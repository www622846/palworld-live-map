const I18N = {
  en: {
    pageTitle: 'Palworld Live Map', pageDescription: 'Self-hosted live map and movement history for Palworld dedicated servers',
    brandSubtitle: 'Players · Bases · Assigned Pals', connecting: 'Connecting', connected: 'Live connection', disconnected: 'Disconnected',
    playersOnlineSuffix: ' online', basesSuffix: ' bases', mapAria: 'Palworld map', mapAreaAria: 'Map area', layersAria: 'Map layers',
    palpagos: 'Palpagos', worldTree: 'World Tree', palpagosAlt: 'Palpagos map', worldTreeAlt: 'World Tree map',
    players: 'Players', bases: 'Bases', movementHistory: 'Movement', events: 'Events', fastTravel: 'Fast Travel', fitMap: 'Fit map',
    timelineAria: 'Movement history timeline', selectDate: 'Select date', calendarAria: 'Select movement history date', previousMonth: 'Previous month', nextMonth: 'Next month',
    sun: 'Sun', mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', hasMovement: 'Movement recorded', recordedAria: ', movement recorded',
    historyTimeAria: 'Select history time', now: 'Now', historySliderAria: 'History time', playAria: 'Play movement history', speed: 'Speed', speedAria: 'Playback speed',
    play: '▶ Play', pause: '❚❚ Pause', live: 'Live', paused: 'Paused', playing: '{speed}× playback', zoomIn: 'Zoom in', zoomOut: 'Zoom out',
    onlinePlayers: 'Online players', loadingPlayers: 'Loading players…', movementStats: 'Movement stats', loadingHistory: 'Loading history…', baseStatus: 'Base status', selectBase: 'Select a base to view assigned Pals.',
    eventLogin: 'Joined', eventLogout: 'Left', eventLevel: 'Level up', eventDiscovery: 'First visit', eventTeleport: 'Fast travel',
    coordinates: 'Coordinates', hourMinute: '{hours}h {minutes}m', minutes: '{minutes}m', noMovement: 'No movement has been recorded up to this time.',
    focus: 'Focus', follow: 'Following', distance: 'Distance', trailTitle: '{name} movement history', noPlayers: 'No players are online.', noGuild: 'No guild',
    hunger: 'Hunger {value}', active: 'Active', idle: 'Idle', noBases: 'No bases were found. Add data/bases.json to show them.', assignedPals: '{count} assigned', noAssignedPals: 'No Pals are assigned.',
    followingToast: 'Following {name} · Drag the map to stop following.', noHistoryForDate: 'No history for {name} on the selected date yet.', followReleased: 'Player follow stopped.',
    historicalPosition: 'Historical position', level: 'Lv.{level}'
  },
  ko: {
    pageTitle: 'Palworld 실시간 지도', pageDescription: '팰월드 데디케이티드 서버용 실시간 지도와 이동 기록',
    brandSubtitle: '플레이어 · 거점 · 배치 팰', connecting: '연결 중', connected: '실시간 연결', disconnected: '연결 끊김',
    playersOnlineSuffix: '명 접속', basesSuffix: '개 거점', mapAria: 'Palworld 지도', mapAreaAria: '지도 지역', layersAria: '표시 항목',
    palpagos: '팰파고스', worldTree: '세계수', palpagosAlt: '팰파고스 제도 지도', worldTreeAlt: '세계수 지도',
    players: '플레이어', bases: '거점', movementHistory: '이동 기록', events: '이벤트', fastTravel: '빠른 이동', fitMap: '지도 맞춤',
    timelineAria: '이동 기록 시간 조절', selectDate: '날짜 선택', calendarAria: '이동 기록 날짜 선택', previousMonth: '이전 달', nextMonth: '다음 달',
    sun: '일', mon: '월', tue: '화', wed: '수', thu: '목', fri: '금', sat: '토', hasMovement: '이동 기록 있음', recordedAria: ', 이동 기록 있음',
    historyTimeAria: '기록 시간 직접 선택', now: '현재', historySliderAria: '기록 시간', playAria: '이동 기록 재생', speed: '속도', speedAria: '재생 속도',
    play: '▶ 재생', pause: '❚❚ 일시정지', live: '실시간', paused: '일시정지', playing: '{speed}× 재생', zoomIn: '확대', zoomOut: '축소',
    onlinePlayers: '현재 접속자', loadingPlayers: '접속자를 불러오는 중입니다.', movementStats: '이동 통계', loadingHistory: '기록을 불러오는 중입니다.', baseStatus: '거점 현황', selectBase: '거점을 선택하면 배치 팰 상태가 표시됩니다.',
    eventLogin: '접속', eventLogout: '접속 종료', eventLevel: '레벨 상승', eventDiscovery: '지역 최초 방문', eventTeleport: '순간 이동',
    coordinates: '좌표', hourMinute: '{hours}시간 {minutes}분', minutes: '{minutes}분', noMovement: '선택한 시점까지의 이동 기록이 없습니다.',
    focus: '집중', follow: '추적 중', distance: '이동 거리', trailTitle: '{name} 이동 기록', noPlayers: '현재 접속자가 없습니다.', noGuild: '길드 없음',
    hunger: '포만도 {value}', active: '활동 중', idle: '대기 중', noBases: '거점 데이터가 없습니다. data/bases.json을 추가하세요.', assignedPals: '{count}마리 배치', noAssignedPals: '배치된 팰이 없습니다.',
    followingToast: '{name} 추적 중 · 지도를 드래그하면 해제됩니다.', noHistoryForDate: '{name}의 선택한 날짜 기록이 아직 없습니다.', followReleased: '플레이어 추적을 해제했습니다.',
    historicalPosition: '과거 위치', level: 'Lv.{level}'
  }
};

let currentLanguage = localStorage.getItem('palworld-map-language') || (navigator.language.toLowerCase().startsWith('ko') ? 'ko' : 'en');
if (!I18N[currentLanguage]) currentLanguage = 'en';

function t(key, values = {}) {
  let text = I18N[currentLanguage][key] ?? I18N.en[key] ?? key;
  for (const [name, value] of Object.entries(values)) text = text.replaceAll(`{${name}}`, value);
  return text;
}

const AREAS = {
  MainMap: {
    image: '/assets/palpagos.svg',
    altKey: 'palpagosAlt',
    minX: -1099400, maxX: 349400, minY: -724400, maxY: 724400
  },
  Tree: {
    image: '/assets/world-tree.svg',
    altKey: 'worldTreeAlt',
    minX: 347351.5, maxX: 689148.5, minY: -818197, maxY: -476400
  }
};

const state = {
  area: 'MainMap', data: null, selectedBase: null,
  scale: 1, x: 0, y: 0, dragging: false, startX: 0, startY: 0,
  dragStartClientX: 0, dragStartClientY: 0, followReleasePending: false,
  baseSize: 0, baseLeft: 0, baseTop: 0,
  historyDate: '', historyCursor: Date.now(), historyPlaying: false,
  historySpeed: 300, historyFrame: null, historyFrameAt: 0, historyLive: true,
  historyScrubbing: false, mapPlayers: [], mapEvents: [],
  calendarMonth: null, calendarOpen: false,
  followedPlayerName: null,
  filters: { player: true, base: true, trail: true, event: true, fastTravel: true }
};

const EVENT_TYPES = {
  login: { icon: '🟢', labelKey: 'eventLogin' },
  logout: { icon: '🔴', labelKey: 'eventLogout' },
  level: { icon: '🆙', labelKey: 'eventLevel' },
  discovery: { icon: '⭐', labelKey: 'eventDiscovery' },
  teleport: { icon: '⚡', labelKey: 'eventTeleport' }
};

const PLAYER_COLORS = [
  '#5ee7f2', '#ffcb6b', '#ff7f8f', '#a78bfa', '#5ee7a2', '#ff9f5b',
  '#70a7ff', '#f472d0', '#d5e75e', '#42d6c7', '#ff6b5e', '#b48cff'
];
const assignedPlayerColors = new Map();

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const viewport = $('#viewport');
const stage = $('#mapStage');
const markers = $('#markers');
const trails = $('#trails');
const toast = $('#toast');

function locale() { return currentLanguage === 'ko' ? 'ko-KR' : 'en-US'; }

function applyLanguage(rerender = true) {
  document.documentElement.lang = currentLanguage;
  document.title = t('pageTitle');
  $('#pageDescription').content = t('pageDescription');
  $$('[data-i18n]').forEach(element => { element.textContent = t(element.dataset.i18n); });
  $$('[data-i18n-aria]').forEach(element => { element.setAttribute('aria-label', t(element.dataset.i18nAria)); });
  $('#languageToggle').textContent = currentLanguage === 'en' ? '한국어' : 'English';
  $('#languageToggle').setAttribute('aria-label', currentLanguage === 'en' ? '한국어로 전환' : 'Switch to English');
  $('#mapImage').alt = t(AREAS[state.area].altKey);
  if (rerender && state.data) {
    $('#connection').textContent = t('connected');
    $('#updatedAt').textContent = new Date().toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    updateHistoryControls(); renderPlayers(); renderBases(); renderTrails(); renderMarkers(); renderStats();
  }
}

function mapArea(x, y) {
  if (x >= AREAS.Tree.minX && x <= AREAS.Tree.maxX && y >= AREAS.Tree.minY && y <= AREAS.Tree.maxY) return 'Tree';
  if (x >= AREAS.MainMap.minX && x <= AREAS.MainMap.maxX && y >= AREAS.MainMap.minY && y <= AREAS.MainMap.maxY) return 'MainMap';
  return null;
}

function percentPosition(x, y, areaName = state.area) {
  const area = AREAS[areaName];
  return {
    left: ((y - area.minY) / (area.maxY - area.minY)) * 100,
    top: ((area.maxX - x) / (area.maxX - area.minX)) * 100
  };
}

function applyTransform() {
  const renderedSize = state.baseSize * state.scale;
  stage.style.width = `${renderedSize}px`;
  stage.style.height = `${renderedSize}px`;
  stage.style.left = `${state.baseLeft + state.x}px`;
  stage.style.top = `${state.baseTop + state.y}px`;
  stage.style.transform = 'none';
}

function layoutStage() {
  const size = Math.min(viewport.clientWidth, viewport.clientHeight);
  state.baseSize = size;
  state.baseLeft = (viewport.clientWidth - size) / 2;
  state.baseTop = (viewport.clientHeight - size) / 2;
  applyTransform();
}

function resetView() {
  state.scale = 1; state.x = 0; state.y = 0; applyTransform();
}

function zoomAt(factor, clientX = viewport.getBoundingClientRect().left + viewport.clientWidth / 2, clientY = viewport.getBoundingClientRect().top + viewport.clientHeight / 2) {
  const rect = viewport.getBoundingClientRect();
  const px = clientX - rect.left; const py = clientY - rect.top;
  const ox = state.baseLeft; const oy = state.baseTop;
  const old = state.scale;
  const maxScale = 20;
  const next = Math.min(maxScale, Math.max(1, old * factor));
  state.x = px - ox - (px - ox - state.x) * (next / old);
  state.y = py - oy - (py - oy - state.y) * (next / old);
  state.scale = next;
  if (next === 1) { state.x = 0; state.y = 0; }
  applyTransform();
}

function setArea(area) {
  state.area = area;
  $('#mapImage').src = AREAS[area].image;
  $('#mapImage').alt = t(AREAS[area].altKey);
  $$('[data-area]').forEach(button => button.classList.toggle('active', button.dataset.area === area));
  resetView(); renderTrails(); renderMarkers(); renderStats();
}

function marker(kind, item, index) {
  if (!state.filters[kind] || mapArea(item.x, item.y) !== state.area) return '';
  const position = percentPosition(item.x, item.y);
  const icon = kind === 'fastTravel' || (kind === 'event' && item.type === 'teleport') ? `<img src="/assets/fast-travel.svg" alt="${escapeHtml(t('fastTravel'))}">` : kind === 'event' ? (EVENT_TYPES[item.type]?.icon || '•') : kind === 'player' ? '●' : '◆';
  const selected = (kind === 'base' && item.id === state.selectedBase) || (kind === 'player' && item.name === state.followedPlayerName) ? ' selected' : '';
  const historical = item.historical ? ' historical' : '';
  const subtype = kind === 'event' ? ` ${item.type}` : '';
  const label = kind === 'event' ? eventText(item) : item.name;
  const color = kind === 'player' ? `;--player-color:${playerColor(item)}` : '';
  return `<button class="marker ${kind}${subtype}${historical}${selected}" data-kind="${kind}" data-index="${index}" style="left:${position.left}%;top:${position.top}%${color}" aria-label="${escapeHtml(label)}">
    <span class="marker-dot">${icon}</span><span class="marker-label">${escapeHtml(label)}</span>
  </button>`;
}

function renderMarkers() {
  if (!state.data) return;
  state.mapPlayers = state.historyLive ? state.data.players : historicalPlayers();
  const followedPlayer = state.mapPlayers.find(player => player.name === state.followedPlayerName);
  stage.classList.toggle('smooth-follow', Boolean(followedPlayer && state.historyLive));
  const followedArea = followedPlayer ? mapArea(followedPlayer.x, followedPlayer.y) : null;
  if (followedArea && followedArea !== state.area) { setArea(followedArea); return; }
  const { start } = selectedDay();
  state.mapEvents = (state.data.events || []).filter(event => event.time >= start && event.time <= state.historyCursor && mapArea(event.x, event.y) === state.area);
  markers.innerHTML = [
    ...state.mapPlayers.map((item, index) => marker('player', item, index)),
    ...state.data.bases.map((item, index) => marker('base', item, index)),
    ...state.mapEvents.map((item, index) => marker('event', item, index)),
    ...(state.data.fastTravelPoints || []).map((item, index) => marker('fastTravel', item, index))
  ].join('');
  $$('.marker').forEach(button => button.addEventListener('click', () => {
    const kind = button.dataset.kind; const index = Number(button.dataset.index);
    const item = kind === 'player' ? state.mapPlayers[index] : kind === 'event' ? state.mapEvents[index] : kind === 'fastTravel' ? state.data.fastTravelPoints[index] : state.data.bases[index];
    if (kind === 'base') { selectBase(item.id); }
    else if (kind === 'event') showToast(`${eventText(item)} · ${new Date(item.time).toLocaleTimeString('ko-KR')}`);
    else if (kind === 'fastTravel') showToast(`${item.name} · ${t('coordinates')} (${gameCoordinate(item.x, item.y)})`);
    else focusPlayer(item);
  }));
  if (followedPlayer) focusActor(followedPlayer);
}

function eventText(event) {
  const type = EVENT_TYPES[event.type] || { icon: '•', labelKey: event.type };
  const detail = event.type === 'level' ? ` · Lv.${event.level}` : event.type === 'discovery' ? ` · ${event.label}` : '';
  return `${type.icon} ${event.name} · ${t(type.labelKey)}${detail}`;
}

function trailColor(id, name = '') {
  const key = String(id || name || 'unknown');
  if (assignedPlayerColors.has(key)) return assignedPlayerColors.get(key);
  let hash = 0;
  for (const character of key) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  const used = new Set(assignedPlayerColors.values());
  let index = hash % PLAYER_COLORS.length;
  for (let offset = 0; offset < PLAYER_COLORS.length; offset++) {
    const color = PLAYER_COLORS[(index + offset) % PLAYER_COLORS.length];
    if (!used.has(color)) {
      assignedPlayerColors.set(key, color);
      return color;
    }
  }
  const color = `hsl(${hash % 360} 82% 64%)`;
  assignedPlayerColors.set(key, color);
  return color;
}

function playerColor(player) {
  const trail = (state.data?.trails || []).find(item => item.name === player.name);
  return trailColor(trail?.id || player.id || player.name, player.name);
}

function dateValue(timestamp) {
  const date = new Date(timestamp);
  const part = value => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${part(date.getMonth() + 1)}-${part(date.getDate())}`;
}

function timeValue(timestamp) {
  const date = new Date(timestamp);
  const part = value => String(value).padStart(2, '0');
  return `${part(date.getHours())}:${part(date.getMinutes())}:${part(date.getSeconds())}`;
}

function recordedDates() {
  const dates = new Set();
  for (const trail of state.data?.trails || []) {
    for (const point of trail.points || []) dates.add(dateValue(point[0]));
  }
  for (const event of state.data?.events || []) dates.add(dateValue(event.time));
  return dates;
}

function setHistoryDate(value) {
  pauseHistory();
  state.historyLive = false;
  state.historyDate = value;
  const [year, month] = value.split('-').map(Number);
  state.calendarMonth = new Date(year, month - 1, 1);
  state.historyCursor = playbackLimit();
  updateHistoryControls(); renderTrails(); renderMarkers(); renderStats();
}

function renderCalendar() {
  if (!state.historyDate) return;
  if (!state.calendarMonth) {
    const [year, month] = state.historyDate.split('-').map(Number);
    state.calendarMonth = new Date(year, month - 1, 1);
  }
  const year = state.calendarMonth.getFullYear();
  const month = state.calendarMonth.getMonth();
  const first = new Date(year, month, 1);
  const gridStart = new Date(year, month, 1 - first.getDay());
  const today = dateValue(Date.now());
  const todayStart = new Date(`${today}T00:00:00`).getTime();
  const available = recordedDates();
  $('#calendarMonth').textContent = new Intl.DateTimeFormat(locale(), { year: 'numeric', month: 'long' }).format(first);
  $('#calendarNext').disabled = year > new Date().getFullYear() || (year === new Date().getFullYear() && month >= new Date().getMonth());
  $('#calendarDays').innerHTML = Array.from({ length: 42 }, (_, index) => {
    const day = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + index);
    const value = dateValue(day.getTime());
    const classes = [
      day.getMonth() !== month ? 'other-month' : '',
      day.getTime() > todayStart ? 'future' : '',
      available.has(value) ? 'has-records' : '',
      value === today ? 'today' : '',
      value === state.historyDate ? 'selected' : ''
    ].filter(Boolean).join(' ');
    const disabled = day.getTime() > todayStart ? ' disabled' : '';
    return `<button type="button" class="${classes}" data-calendar-date="${value}"${disabled} aria-label="${value}${available.has(value) ? t('recordedAria') : ''}">${day.getDate()}</button>`;
  }).join('');
  $$('[data-calendar-date]').forEach(button => button.addEventListener('click', () => {
    if (button.disabled) return;
    setHistoryDate(button.dataset.calendarDate);
    toggleCalendar(false);
  }));
}

function toggleCalendar(open = !state.calendarOpen) {
  state.calendarOpen = open;
  $('#historyCalendar').hidden = !open;
  $('#calendarToggle').setAttribute('aria-expanded', String(open));
  if (open) renderCalendar();
}

function selectedDay() {
  const [year, month, day] = state.historyDate.split('-').map(Number);
  const start = new Date(year, month - 1, day).getTime();
  return { start, end: new Date(year, month - 1, day + 1).getTime() - 1 };
}

function playbackLimit() {
  const { end } = selectedDay();
  return state.historyDate === dateValue(Date.now()) ? Math.min(end, Date.now()) : end;
}

function updateHistoryControls() {
  const { start } = selectedDay();
  const slider = $('#historySlider');
  const maximum = Math.max(0, Math.floor((playbackLimit() - start) / 1000));
  slider.max = String(maximum);
  slider.value = String(Math.max(0, Math.min(maximum, Math.floor((state.historyCursor - start) / 1000))));
  $('#historyDate').value = state.historyDate;
  $('#calendarLabel').textContent = state.historyDate.split('-').join('. ');
  $('#historyTime').value = timeValue(state.historyCursor);
  $('#historySpeed').value = String(state.historySpeed);
  $('#historyPlay').textContent = state.historyPlaying ? t('pause') : t('play');
  $('#historyStatus').textContent = state.historyLive ? `${t('live')} · 1×` : state.historyPlaying ? t('playing', { speed: state.historySpeed }) : t('paused');
  if (state.calendarOpen) renderCalendar();
}

function pauseHistory() {
  state.historyPlaying = false;
  state.historyFrameAt = 0;
  if (state.historyFrame) cancelAnimationFrame(state.historyFrame);
  state.historyFrame = null;
  updateHistoryControls();
}

function historyTick(frameAt) {
  if (!state.historyPlaying) return;
  const end = playbackLimit();
  if (state.historyFrameAt) state.historyCursor += (frameAt - state.historyFrameAt) * state.historySpeed;
  state.historyFrameAt = frameAt;
  if (state.historyCursor >= end) {
    state.historyCursor = end;
    if (state.historyDate === dateValue(Date.now())) {
      state.historySpeed = 1;
      state.historyLive = true;
      state.historyPlaying = false;
      state.historyFrameAt = 0;
      state.historyFrame = null;
      updateHistoryControls(); renderTrails(); renderMarkers(); renderStats(); return;
    }
    pauseHistory(); renderTrails(); renderMarkers(); renderStats(); return;
  }
  updateHistoryControls(); renderTrails(); renderMarkers(); renderStats();
  state.historyFrame = requestAnimationFrame(historyTick);
}

function toggleHistoryPlayback() {
  if (state.historyPlaying) { pauseHistory(); return; }
  const { start } = selectedDay();
  const end = playbackLimit();
  if (state.historyCursor >= end - 1000) state.historyCursor = start;
  state.historyLive = false;
  state.historyPlaying = true;
  state.historyFrameAt = 0;
  updateHistoryControls();
  state.historyFrame = requestAnimationFrame(historyTick);
}

function scrubHistory(event) {
  const slider = $('#historySlider');
  const rect = slider.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
  const start = selectedDay().start;
  state.historyCursor = start + ratio * (playbackLimit() - start);
  state.historyLive = false;
  updateHistoryControls(); renderTrails(); renderMarkers(); renderStats();
}

function historicalPlayers() {
  const { start } = selectedDay();
  return (state.data?.trails || []).flatMap(trail => {
    let last = null;
    let next = null;
    for (const point of trail.points || []) {
      if (point[0] >= start && point[0] <= state.historyCursor) last = point;
      if (point[0] > state.historyCursor) { next = point; break; }
    }
    if (!last || state.historyCursor - last[0] > 90_000) return [];
    const point = interpolateRoutePoint(last, next, state.historyCursor) || last;
    return [{ id: trail.id, name: trail.name, x: point[1], y: point[2], level: null, historical: true }];
  });
}

function interpolateRoutePoint(previous, next, timestamp) {
  if (!previous || !next) return previous;
  const gap = next[0] - previous[0];
  const distance = Math.hypot(next[1] - previous[1], next[2] - previous[2]);
  if (gap <= 0 || gap > 90_000 || distance > 25_000) return previous;
  const ratio = Math.max(0, Math.min(1, (timestamp - previous[0]) / gap));
  return [timestamp, previous[1] + (next[1] - previous[1]) * ratio, previous[2] + (next[2] - previous[2]) * ratio];
}

function durationText(milliseconds) {
  const minutes = Math.max(0, Math.round(milliseconds / 60_000));
  const hours = Math.floor(minutes / 60);
  return hours ? t('hourMinute', { hours, minutes: minutes % 60 }) : t('minutes', { minutes });
}

function distanceText(worldUnits) {
  const meters = worldUnits / 100;
  return meters >= 1000 ? `${(meters / 1000).toFixed(1)}km` : `${Math.round(meters)}m`;
}

function renderStats() {
  if (!state.data) return;
  const { start } = selectedDay();
  const stats = (state.data.trails || []).flatMap(trail => {
    const points = (trail.points || []).filter(point => point[0] >= start && point[0] <= state.historyCursor);
    if (!points.length) return [];
    let distance = 0;
    let playTime = 0;
    for (let index = 1; index < points.length; index++) {
      const previous = points[index - 1]; const current = points[index];
      const gap = current[0] - previous[0];
      const step = Math.hypot(current[1] - previous[1], current[2] - previous[2]);
      if (gap <= 90_000 && step <= 25_000) {
        playTime += gap;
        distance += step;
      }
    }
    return [{ id: trail.id, name: trail.name, distance, playTime }];
  }).sort((a, b) => b.playTime - a.playTime);
  const root = $('#historyStats');
  $('#statsPeriod').textContent = state.historyDate;
  if (!stats.length) {
    root.className = 'history-stats empty-state';
    root.textContent = t('noMovement');
  } else {
    root.className = 'history-stats';
    root.innerHTML = stats.map((item, index) => `<div class="history-stat"><button class="history-player-button" type="button" data-history-player="${index}" style="color:${trailColor(item.id, item.name)}" title="${escapeHtml(`${item.name} ${t('focus')}`)}">${escapeHtml(item.name)} <small>◎ ${t('focus')}</small></button><strong>${durationText(item.playTime)}</strong><span>${t('distance')}</span><span>${distanceText(item.distance)}</span></div>`).join('');
    $$('[data-history-player]').forEach(button => button.addEventListener('click', () => focusHistoricalPlayer(stats[Number(button.dataset.historyPlayer)])));
  }
  const recentEvents = (state.data.events || [])
    .filter(event => event.time >= start && event.time <= state.historyCursor)
    .slice(-6).reverse();
  $('#eventList').innerHTML = recentEvents.map(event => `<div class="event-row"><span>${EVENT_TYPES[event.type]?.icon || '•'}</span><b>${escapeHtml(eventText(event).replace(/^\S+\s/, ''))}</b><time>${new Date(event.time).toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit' })}</time></div>`).join('');
}

function smoothTrailPath(points) {
  if (points.length < 2) return '';
  const fixed = value => Number(value).toFixed(2);
  let path = `M ${fixed(points[0][0])} ${fixed(points[0][1])}`;
  for (let index = 0; index < points.length - 1; index++) {
    const p0 = points[index - 1] || points[index];
    const p1 = points[index];
    const p2 = points[index + 1];
    const p3 = points[index + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    path += ` C ${fixed(c1x)} ${fixed(c1y)}, ${fixed(c2x)} ${fixed(c2y)}, ${fixed(p2[0])} ${fixed(p2[1])}`;
  }
  return path;
}

function renderTrails() {
  if (!state.data || !state.filters.trail) { trails.innerHTML = ''; return; }
  const { start } = selectedDay();
  trails.innerHTML = (state.data.trails || []).flatMap(trail => {
    const segments = [];
    let current = [];
    let previous = null;
    for (const point of trail.points || []) {
      const [time, x, y] = point;
      if (time < start) continue;
      if (time > state.historyCursor) {
        const interpolated = interpolateRoutePoint(previous, point, state.historyCursor);
        if (interpolated && interpolated !== previous && mapArea(interpolated[1], interpolated[2]) === state.area) {
          const position = percentPosition(interpolated[1], interpolated[2]);
          current.push([position.left * 10, position.top * 10]);
        }
        break;
      }
      if (mapArea(x, y) !== state.area) {
        if (current.length > 1) segments.push(current);
        current = [];
        previous = null;
        continue;
      }
      const disconnected = previous && (time - previous[0] > 90_000 || Math.hypot(x - previous[1], y - previous[2]) > 25_000);
      if (disconnected) {
        if (current.length > 1) segments.push(current);
        current = [];
      }
      const position = percentPosition(x, y);
      current.push([position.left * 10, position.top * 10]);
      previous = point;
    }
    if (current.length > 1) segments.push(current);
    return segments.map(points => `<path class="trail-line" stroke="${trailColor(trail.id, trail.name)}" d="${smoothTrailPath(points)}"><title>${escapeHtml(t('trailTitle', { name: trail.name }))}</title></path>`);
  }).join('');
}

function gameCoordinate(worldX, worldY) {
  const x = Math.round((worldY - 157935) / 459);
  const y = Math.round((worldX + 123930) / 459);
  return `${x}, ${y}`;
}

function hpView(hp, maxHp) {
  if (!Number.isFinite(hp) || !Number.isFinite(maxHp) || maxHp <= 0) return '<span>HP —</span>';
  const percent = Math.max(0, Math.min(100, hp / maxHp * 100));
  return `<span>HP ${Math.round(percent)}%</span><div class="hp-bar"><i style="width:${percent}%"></i></div>`;
}

function renderPlayers() {
  const root = $('#playerList');
  if (!state.data.players.length) { root.className = 'player-list empty-state'; root.textContent = t('noPlayers'); return; }
  root.className = 'player-list';
  root.innerHTML = state.data.players.map((player, index) => `<article class="player-row${player.name === state.followedPlayerName ? ' following' : ''}" data-player="${index}" style="--player-color:${playerColor(player)}">
    <div class="avatar">${escapeHtml(player.name.slice(0, 1).toUpperCase())}</div>
    <div><div class="player-name">${escapeHtml(player.name)}${player.name === state.followedPlayerName ? `<span class="follow-badge">${t('follow')}</span>` : ''}</div><div class="player-meta">${t('level', { level: player.level })} · ${escapeHtml(player.guildName || t('noGuild'))} · (${gameCoordinate(player.x, player.y)})</div></div>
    <div class="hp">${hpView(player.hp, player.maxHp)}</div>
  </article>`).join('');
  $$('[data-player]').forEach(row => row.addEventListener('click', () => focusPlayer(state.data.players[Number(row.dataset.player)])));
}

function statusText(pal) {
  if (Number.isFinite(pal.hunger)) return t('hunger', { value: Math.round(pal.hunger) });
  const action = pal.action || pal.aiAction || (pal.active ? t('active') : t('idle'));
  return String(action).replace(/^EPalActionType::/, '').replaceAll('_', ' ');
}

function renderBases() {
  const tabs = $('#baseTabs');
  if (!state.data.bases.length) {
    tabs.innerHTML = ''; $('#baseDetail').className = 'base-detail empty-state'; $('#baseDetail').textContent = t('noBases'); return;
  }
  if (!state.data.bases.some(base => base.id === state.selectedBase)) state.selectedBase = state.data.bases[0].id;
  tabs.innerHTML = state.data.bases.map(base => `<button data-base="${base.id}" class="${base.id === state.selectedBase ? 'active' : ''}">${escapeHtml(base.name)}</button>`).join('');
  $$('[data-base]').forEach(button => button.addEventListener('click', () => selectBase(button.dataset.base)));
  const base = state.data.bases.find(item => item.id === state.selectedBase);
  const detail = $('#baseDetail'); detail.className = 'base-detail';
  detail.innerHTML = `<div class="base-summary"><span><b>${escapeHtml(base.guildName || base.name)}</b><br>${t('coordinates')} (${gameCoordinate(base.x, base.y)})</span><span>${t('assignedPals', { count: base.pals.length })}</span></div>
    <div class="pal-grid">${base.pals.length ? base.pals.map(pal => {
      const ratio = Number.isFinite(pal.hp) && Number.isFinite(pal.maxHp) && pal.maxHp > 0 ? pal.hp / pal.maxHp : 1;
      const statusClass = ratio < .35 ? 'bad' : pal.active ? '' : 'idle';
      return `<div class="pal-card ${ratio < .35 ? 'warn' : ''}"><div class="pal-name">${escapeHtml(pal.name)} <small>Lv.${pal.level}</small></div><div class="pal-status"><i class="status-dot ${statusClass}"></i>${escapeHtml(statusText(pal))}</div></div>`;
    }).join('') : `<div class="empty-state">${t('noAssignedPals')}</div>`}</div>`;
}

function selectBase(id) {
  releasePlayerFollow();
  state.selectedBase = id; renderBases(); renderMarkers();
  const base = state.data.bases.find(item => item.id === id); if (base) focusActor(base);
}

function focusPlayer(player) {
  state.followedPlayerName = player.name;
  const area = mapArea(player.x, player.y);
  if (area && area !== state.area) setArea(area);
  else focusActor(player);
  renderPlayers(); renderMarkers();
  showToast(t('followingToast', { name: player.name }));
}

function focusHistoricalPlayer(player) {
  const visible = historicalPlayers().find(item => item.name === player.name);
  if (visible) { focusPlayer(visible); return; }
  const trail = (state.data?.trails || []).find(item => item.id === player.id || item.name === player.name);
  const { start } = selectedDay();
  const points = (trail?.points || []).filter(point => point[0] >= start && point[0] <= state.historyCursor);
  const last = points.at(-1);
  if (!last) { showToast(t('noHistoryForDate', { name: player.name })); return; }
  pauseHistory();
  state.historyLive = false;
  state.historyCursor = last[0];
  updateHistoryControls(); renderTrails(); renderMarkers(); renderStats();
  focusPlayer({ id: trail.id, name: trail.name, x: last[1], y: last[2], level: null, historical: true });
}

function releasePlayerFollow(notify = false) {
  if (!state.followedPlayerName) return;
  state.followedPlayerName = null;
  stage.classList.remove('smooth-follow');
  $$('.marker.player.selected').forEach(marker => marker.classList.remove('selected'));
  $$('.player-row.following').forEach(row => row.classList.remove('following'));
  if (notify) showToast(t('followReleased'));
}

function focusActor(actor) {
  const area = mapArea(actor.x, actor.y); if (!area) return;
  const currentScale = area === state.area ? state.scale : 1;
  if (area !== state.area) setArea(area);
  const position = percentPosition(actor.x, actor.y, area);
  state.scale = Math.max(currentScale, 2.2);
  state.x = viewport.clientWidth / 2 - state.baseLeft - state.baseSize * state.scale * position.left / 100;
  state.y = viewport.clientHeight / 2 - state.baseTop - state.baseSize * state.scale * position.top / 100;
  applyTransform();
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char]);
}

function showToast(message) {
  toast.textContent = message; toast.classList.add('show'); clearTimeout(showToast.timer); showToast.timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function render(data) {
  state.data = data;
  if (!state.historyDate) state.historyDate = dateValue(Date.now());
  if (state.historyLive) {
    state.historyDate = dateValue(Date.now());
    state.historyCursor = Date.now();
  }
  $('#fps').textContent = Number.isFinite(data.fps) ? Math.round(data.fps) : '—';
  $('#playerCount').textContent = data.players.length; $('#baseCount').textContent = data.bases.length;
  $('#connection').textContent = t('connected'); $('.live-dot').className = 'live-dot online';
  $('#updatedAt').textContent = new Date().toLocaleTimeString(locale(), { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  updateHistoryControls(); renderPlayers(); renderBases(); renderTrails(); renderMarkers(); renderStats();
}

async function refresh() {
  try {
    const response = await fetch('/api/snapshot', { cache: 'no-store' });
    if (!response.ok) throw new Error('snapshot unavailable');
    render(await response.json());
  } catch {
    $('#connection').textContent = t('disconnected'); $('.live-dot').className = 'live-dot offline';
  }
}

$$('[data-area]').forEach(button => button.addEventListener('click', () => { releasePlayerFollow(); setArea(button.dataset.area); }));
$$('[data-filter]').forEach(input => input.addEventListener('change', () => { state.filters[input.dataset.filter] = input.checked; renderTrails(); renderMarkers(); renderStats(); }));
$('#calendarToggle').addEventListener('click', event => { event.stopPropagation(); toggleCalendar(); });
$('#calendarPrev').addEventListener('click', () => {
  state.calendarMonth = new Date(state.calendarMonth.getFullYear(), state.calendarMonth.getMonth() - 1, 1);
  renderCalendar();
});
$('#calendarNext').addEventListener('click', () => {
  if ($('#calendarNext').disabled) return;
  state.calendarMonth = new Date(state.calendarMonth.getFullYear(), state.calendarMonth.getMonth() + 1, 1);
  renderCalendar();
});
$('#historyCalendar').addEventListener('click', event => event.stopPropagation());
document.addEventListener('click', event => { if (state.calendarOpen && !event.target.closest('.calendar-control')) toggleCalendar(false); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && state.calendarOpen) toggleCalendar(false); });
$('#historyTime').addEventListener('input', event => {
  const [hour = 0, minute = 0, second = 0] = event.target.value.split(':').map(Number);
  if (![hour, minute, second].every(Number.isFinite)) return;
  pauseHistory(); state.historyLive = false;
  state.historyCursor = Math.min(playbackLimit(), selectedDay().start + (hour * 3600 + minute * 60 + second) * 1000);
  updateHistoryControls(); renderTrails(); renderMarkers(); renderStats();
});
$('#historySlider').addEventListener('input', event => {
  state.historyLive = false; pauseHistory(); state.historyCursor = selectedDay().start + Number(event.target.value) * 1000;
  state.historyCursor = Math.min(playbackLimit(), state.historyCursor);
  updateHistoryControls(); renderTrails(); renderMarkers(); renderStats();
});
$('#historySlider').addEventListener('pointerdown', event => {
  event.preventDefault(); event.stopPropagation();
  state.historyLive = false; pauseHistory(); state.historyScrubbing = true;
  event.currentTarget.setPointerCapture(event.pointerId);
  scrubHistory(event);
});
$('#historySlider').addEventListener('pointermove', event => {
  if (!state.historyScrubbing) return;
  event.preventDefault(); scrubHistory(event);
});
$('#historySlider').addEventListener('pointerup', event => {
  if (!state.historyScrubbing) return;
  scrubHistory(event); state.historyScrubbing = false;
  if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
});
$('#historySlider').addEventListener('pointercancel', () => { state.historyScrubbing = false; });
$('#historyPlay').addEventListener('click', toggleHistoryPlayback);
$('#historySpeed').addEventListener('change', event => { state.historySpeed = Number(event.target.value); updateHistoryControls(); });
$('#languageToggle').addEventListener('click', () => {
  currentLanguage = currentLanguage === 'en' ? 'ko' : 'en';
  localStorage.setItem('palworld-map-language', currentLanguage);
  applyLanguage();
});
$('#historyLive').addEventListener('click', () => {
  pauseHistory(); state.historyLive = true; state.historySpeed = 1; state.historyDate = dateValue(Date.now()); state.historyCursor = Date.now();
  state.calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  updateHistoryControls(); renderTrails(); renderMarkers(); renderStats();
});
$('#resetView').addEventListener('click', () => { releasePlayerFollow(); resetView(); }); $('#zoomIn').addEventListener('click', () => zoomAt(1.35)); $('#zoomOut').addEventListener('click', () => zoomAt(1 / 1.35));
viewport.addEventListener('wheel', event => { event.preventDefault(); zoomAt(event.deltaY < 0 ? 1.18 : 1 / 1.18, event.clientX, event.clientY); }, { passive: false });
$('.history-panel').addEventListener('pointerdown', event => event.stopPropagation());
$('.history-panel').addEventListener('wheel', event => event.stopPropagation());
viewport.addEventListener('pointerdown', event => { if (event.target.closest('.marker, .history-panel, .zoom-controls')) return; state.dragging = true; state.startX = event.clientX - state.x; state.startY = event.clientY - state.y; state.dragStartClientX = event.clientX; state.dragStartClientY = event.clientY; state.followReleasePending = Boolean(state.followedPlayerName); viewport.classList.add('dragging'); try { viewport.setPointerCapture(event.pointerId); } catch {} });
viewport.addEventListener('pointermove', event => {
  if (!state.dragging) return;
  if (state.followReleasePending && Math.hypot(event.clientX - state.dragStartClientX, event.clientY - state.dragStartClientY) > 4) {
    state.followReleasePending = false; releasePlayerFollow(true);
  }
  if (state.scale === 1) return;
  state.x = event.clientX - state.startX; state.y = event.clientY - state.startY; applyTransform();
});
viewport.addEventListener('pointerup', () => { state.dragging = false; state.followReleasePending = false; viewport.classList.remove('dragging'); });
window.addEventListener('resize', () => { resetView(); layoutStage(); });

applyLanguage(false); layoutStage(); refresh(); setInterval(refresh, 5_000);
