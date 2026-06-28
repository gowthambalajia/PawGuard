/**
 * PawGuard – Boarding Centers Map
 * Handles the interactive map on boarding.html
 */

let boardMap        = null;
let boardCluster    = null;
let boardUserMarker = null;
let boardUserLat    = null;
let boardUserLng    = null;
let boardData       = [];
let boardMapType    = 'all';

function initBoardMap() {
  boardMap     = initMap('boardMapContainer');
  boardCluster = addClusterGroup(boardMap);
  detectBoardUserLocation();
}

function detectBoardUserLocation() {
  const btn = document.getElementById('boardNearMeBtn');
  if (btn) btn.disabled = true;

  if (!navigator.geolocation) {
    showBoardMarkers(boardData);
    if (btn) btn.disabled = false;
    return;
  }

  navigator.geolocation.getCurrentPosition(
    pos => {
      boardUserLat = pos.coords.latitude;
      boardUserLng = pos.coords.longitude;
      placeBoardUserMarker(boardUserLat, boardUserLng);
      boardMap.setView([boardUserLat, boardUserLng], 13);
      showBoardMarkers(boardData);
      if (btn) btn.disabled = false;
    },
    () => {
      showBoardMarkers(boardData);
      if (btn) btn.disabled = false;
    },
    { timeout: 8000 }
  );
}

function placeBoardUserMarker(lat, lng) {
  if (boardUserMarker) boardMap.removeLayer(boardUserMarker);
  boardUserMarker = L.marker([lat, lng], { icon: makePulseIcon(), zIndexOffset: 1000 })
    .addTo(boardMap)
    .bindPopup('<b>📍 You are here</b>');
}

async function loadBoardMapData() {
  setMapLoading('boardMapWrapper', true);
  try {
    const res  = await apiFetch('/boarding');
    boardData  = (res.data || []).filter(c => c.lat && c.lng);
    showBoardMarkers(boardData);
  } catch (e) {
    console.error('Map load failed', e);
  }
  setMapLoading('boardMapWrapper', false);
}

const BOARD_ICON_MAP = { boarding: ICONS.boarding, shelter: ICONS.shelter, care_center: ICONS.care_center };
const BOARD_BADGE    = { boarding: 'badge-amber', shelter: 'badge-red', care_center: 'badge-green' };
const BOARD_LABEL    = { boarding: '🏠 Boarding', shelter: '🏚 Shelter', care_center: '💚 Care Center' };

function showBoardMarkers(items) {
  boardCluster.clearLayers();

  let filtered = items;
  if (boardMapType !== 'all') filtered = items.filter(c => c.type === boardMapType);

  if (boardUserLat !== null) {
    filtered = filtered
      .map(c => ({ ...c, _dist: haversineDistance(boardUserLat, boardUserLng, c.lat, c.lng) }))
      .sort((a, b) => a._dist - b._dist);
  }

  const badge = document.getElementById('boardMapCount');
  if (badge) badge.textContent = `${filtered.length} shown`;

  filtered.forEach(c => {
    const dist = boardUserLat !== null
      ? `<div class="pg-popup-dist">📏 ${fmtDist(c._dist)} away</div>`
      : '';

    const popup = `
      <div class="pg-popup">
        <div class="pg-popup-badge ${BOARD_BADGE[c.type] || 'badge-amber'}">
          ${BOARD_LABEL[c.type] || c.type}
        </div>
        <h4>${c.name}</h4>
        ${dist}
        <div class="pg-popup-row">📍 ${c.address}</div>
        <div class="pg-popup-row">📞 ${c.contact}</div>
        ${c.capacity ? `<div class="pg-popup-row">🐾 Capacity: ${c.capacity} animals</div>` : ''}
        ${c.services  ? `<div class="pg-popup-row">🛎 ${c.services}</div>` : ''}
        ${c.description ? `<div class="pg-popup-desc">${c.description}</div>` : ''}
        <div class="pg-popup-actions">
          <a href="${googleMapsUrl(c.lat, c.lng)}" target="_blank" class="pg-popup-btn pg-btn-maps">
            🗺 Open in Google Maps
          </a>
          <a href="tel:${c.contact}" class="pg-popup-btn pg-btn-call">📞 Call</a>
        </div>
      </div>`;

    const icon   = BOARD_ICON_MAP[c.type] || ICONS.boarding;
    const marker = L.marker([c.lat, c.lng], { icon }).bindPopup(popup, { maxWidth: 280 });
    boardCluster.addLayer(marker);
  });

  const allLatLngs = filtered.filter(c => c.lat && c.lng).map(c => [c.lat, c.lng]);
  if (boardUserLat) allLatLngs.push([boardUserLat, boardUserLng]);
  if (allLatLngs.length > 1) boardMap.fitBounds(allLatLngs, { padding: [40, 40] });
}

function setBoardMapFilter(btn, type) {
  document.querySelectorAll('.pg-map-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  boardMapType = type;
  showBoardMarkers(boardData);
}

function boardNearMe() {
  if (boardUserLat !== null) {
    boardMap.setView([boardUserLat, boardUserLng], 14);
  } else {
    detectBoardUserLocation();
  }
}
