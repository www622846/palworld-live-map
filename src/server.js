import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = resolve(root, 'public');
const historyPath = resolve(root, 'runtime/map-history.json');
const fastTravelPath = resolve(root, 'data/fast-travel.json');
const basesPath = resolve(root, 'data/bases.json');

const config = {
  host: process.env.MAP_HOST || '127.0.0.1',
  port: Number(process.env.MAP_PORT || 8787),
  accessMode: process.env.MAP_ACCESS_MODE || 'local',
  apiUrl: (process.env.PALWORLD_API_URL || 'http://127.0.0.1:8212/v1/api').replace(/\/$/, ''),
  apiUsername: process.env.PALWORLD_API_USERNAME || 'admin',
  apiPassword: process.env.PALWORLD_API_PASSWORD || '',
  demo: process.env.DEMO_MODE === 'true'
};

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp'
};

const finite = value => Number.isFinite(Number(value)) ? Number(value) : null;

function isLocal(address) {
  const value = String(address || '').replace(/^::ffff:/, '');
  return value === '127.0.0.1' || value === '::1';
}

function isTailscale(address) {
  const parts = String(address || '').replace(/^::ffff:/, '').split('.').map(Number);
  return parts.length === 4 && parts.every(part => Number.isInteger(part) && part >= 0 && part <= 255)
    && parts[0] === 100 && parts[1] >= 64 && parts[1] <= 127;
}

function allowedViewer(address) {
  if (config.accessMode === 'all') return true;
  if (config.accessMode === 'tailscale') return isLocal(address) || isTailscale(address);
  return isLocal(address);
}

function toWorld(player) {
  let x = finite(player.locationX);
  let y = finite(player.locationY);
  if (x === null || y === null) return null;
  if (Math.abs(x) <= 2000 && Math.abs(y) <= 2000) [x, y] = [-y * 459 - 123930, x * 459 + 157935];
  return { x, y };
}

class PalworldApi {
  constructor() {
    this.auth = Buffer.from(`${config.apiUsername}:${config.apiPassword}`).toString('base64');
  }

  async get(path) {
    const response = await fetch(`${config.apiUrl}${path}`, {
      headers: { Accept: 'application/json', Authorization: `Basic ${this.auth}` },
      signal: AbortSignal.timeout(10_000)
    });
    if (!response.ok) throw new Error(`Palworld REST API ${path}: HTTP ${response.status}`);
    return response.json();
  }

  async players() {
    if (config.demo) return demoPlayers();
    const data = await this.get('/players');
    return (data?.players || []).map(player => ({
      id: player.userId || player.playerId || player.accountName || player.name,
      name: player.name || player.accountName || 'unknown',
      level: finite(player.level) || 0,
      locationX: player.location_x,
      locationY: player.location_y
    }));
  }

  async metrics() {
    if (config.demo) return { serverfps: 60 };
    return this.get('/metrics');
  }
}

function demoPlayers() {
  const phase = Date.now() / 18_000;
  return [
    { id: 'demo-one', name: 'Explorer', level: 42, locationX: -320000 + Math.sin(phase) * 90000, locationY: 210000 + Math.cos(phase) * 70000 },
    { id: 'demo-two', name: 'Builder', level: 35, locationX: -180000 + Math.sin(phase * .7) * 60000, locationY: 80000 + Math.cos(phase * .7) * 50000 }
  ];
}

class LiveMap {
  constructor() {
    this.api = new PalworldApi();
    this.history = { version: 1, players: {}, events: [] };
    this.fastTravelPoints = [];
    this.onlinePlayers = new Map();
    this.trackingReady = false;
    this.cache = null;
    this.cacheAt = 0;
    this.historyWrite = Promise.resolve();
  }

  async prepare() {
    await mkdir(dirname(historyPath), { recursive: true });
    this.fastTravelPoints = await readJson(fastTravelPath, []);
    const saved = await readJson(historyPath, null);
    if (saved?.version === 1 && saved.players) this.history = saved;
    this.history.events ||= [];
    if (!config.demo && !config.apiPassword) console.warn('PALWORLD_API_PASSWORD is not set. REST API requests will fail until configured.');
  }

  playerKey(player) {
    return createHash('sha256').update(String(player.id || player.name)).digest('hex').slice(0, 16);
  }

  addEvent(event) {
    this.history.events.push(event);
    if (this.history.events.length > 100_000) this.history.events.splice(0, this.history.events.length - 100_000);
  }

  recordPlayers(players) {
    const now = Date.now();
    let changed = false;
    const current = new Map();
    for (const player of players) {
      const position = toWorld(player);
      if (!position) continue;
      const { x, y } = position;
      const key = this.playerKey(player);
      const entry = this.history.players[key] ||= { name: player.name, points: [], visited: [] };
      entry.name = player.name;
      entry.visited ||= [];
      const level = finite(player.level) || 0;
      const previous = this.onlinePlayers.get(key);
      current.set(key, { name: player.name, level, x, y });
      if (this.trackingReady && !previous) { this.addEvent({ time: now, type: 'login', playerId: key, name: player.name, x, y }); changed = true; }
      if (this.trackingReady && previous && level > previous.level) { this.addEvent({ time: now, type: 'level', playerId: key, name: player.name, x, y, level }); changed = true; }

      const nearby = this.fastTravelPoints
        .map(point => ({ ...point, distance: Math.hypot(x - point.x, y - point.y) }))
        .filter(point => point.distance <= 25_000)
        .sort((a, b) => a.distance - b.distance)[0];
      if (nearby && !entry.visited.includes(nearby.id)) {
        entry.visited.push(nearby.id);
        if (this.trackingReady) this.addEvent({ time: now, type: 'discovery', playerId: key, name: player.name, x, y, label: nearby.name });
        changed = true;
      }

      const last = entry.points.at(-1);
      if (!last || Math.hypot(x - last[1], y - last[2]) >= 2 || now - last[0] >= 60_000) {
        entry.points.push([now, x, y]);
        if (entry.points.length > 250_000) entry.points.splice(0, entry.points.length - 250_000);
        changed = true;
      }
    }
    if (this.trackingReady) {
      for (const [key, previous] of this.onlinePlayers) {
        if (!current.has(key)) { this.addEvent({ time: now, type: 'logout', playerId: key, name: previous.name, x: previous.x, y: previous.y }); changed = true; }
      }
    }
    this.onlinePlayers = current;
    this.trackingReady = true;
    if (changed) this.historyWrite = this.historyWrite.then(() => this.persistHistory()).catch(error => console.error(`History write failed: ${error.message}`));
  }

  async persistHistory() {
    const temporary = `${historyPath}.tmp`;
    await writeFile(temporary, JSON.stringify(this.history), 'utf8');
    await rename(temporary, historyPath);
  }

  async collect() {
    try { this.recordPlayers(await this.api.players()); }
    catch (error) { console.error(`Player tracking failed: ${error.message}`); }
  }

  async snapshot() {
    if (this.cache && Date.now() - this.cacheAt < 2_000) return this.cache;
    const [playersResult, metricsResult, bases] = await Promise.all([
      this.api.players().catch(() => []),
      this.api.metrics().catch(() => null),
      readJson(basesPath, config.demo ? demoBases() : [])
    ]);
    this.cache = {
      time: new Date().toISOString(),
      fps: finite(metricsResult?.serverfps),
      players: playersResult.flatMap(player => {
        const position = toWorld(player);
        return position ? [{ id: player.id, name: player.name, level: player.level, hp: null, maxHp: null, guildName: '', ...position }] : [];
      }),
      bases,
      trails: Object.entries(this.history.players).map(([id, player]) => ({ id, name: player.name, points: player.points })),
      events: this.history.events,
      fastTravelPoints: this.fastTravelPoints
    };
    this.cacheAt = Date.now();
    return this.cache;
  }

  async serveFile(pathname, response) {
    const name = pathname === '/' ? 'index.html' : pathname.slice(1);
    const path = resolve(publicDir, name);
    if (!path.startsWith(`${publicDir}/`) && path !== resolve(publicDir, 'index.html')) return false;
    try {
      const info = await stat(path);
      if (!info.isFile()) return false;
      response.writeHead(200, {
        'Content-Type': contentTypes[extname(path)] || 'application/octet-stream',
        'Cache-Control': ['.svg', '.webp'].includes(extname(path)) ? 'public, max-age=86400' : 'no-cache',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'no-referrer'
      });
      createReadStream(path).pipe(response);
      return true;
    } catch { return false; }
  }

  async handle(request, response) {
    if (!allowedViewer(request.socket.remoteAddress)) {
      response.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Access denied by MAP_ACCESS_MODE.');
      return;
    }
    const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
    if (request.method === 'GET' && url.pathname === '/api/snapshot') {
      response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
      response.end(JSON.stringify(await this.snapshot()));
      return;
    }
    if (request.method === 'GET' && await this.serveFile(url.pathname, response)) return;
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  }

  async start() {
    await this.prepare();
    const server = createServer((request, response) => this.handle(request, response).catch(error => {
      console.error(`Request failed: ${error.message}`);
      if (!response.headersSent) response.writeHead(500);
      response.end();
    }));
    await new Promise((resolveStart, reject) => {
      server.once('error', reject);
      server.listen(config.port, config.host, resolveStart);
    });
    await this.collect();
    const timer = setInterval(() => this.collect(), 5_000);
    timer.unref();
    console.log(`Palworld Live Map: http://${config.host}:${config.port} (${config.accessMode})`);
  }
}

async function readJson(path, fallback) {
  try { return JSON.parse(await readFile(path, 'utf8')); }
  catch (error) {
    if (error.code !== 'ENOENT') console.error(`Failed to read ${path}: ${error.message}`);
    return fallback;
  }
}

function demoBases() {
  return [{ id: 'demo-base', name: 'Demo Base', guildName: 'Demo Guild', x: -260000, y: 180000, z: 0, pals: [] }];
}

await new LiveMap().start();
