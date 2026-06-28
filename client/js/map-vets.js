/**
 * PawGuard – Vet Clinics & Pet Stores Map
 * Handles the interactive map on vet.html
 */

let vetMap        = null;
let vetCluster    = null;
let vetUserMarker = null;
let vetUserLat    = null;
let vetUserLng    = null;
let vetData       = [];
let activeMapType = 'all'; // 'all' | 'vet_clinic' | 'pet_store'

// ─── Boot ─────────────────────────────────────────────────────────────────────
function initVetMap() {
  vetMap     = initMap('vetMapContainer');
  vetCluster = addClusterGroup(vetMap);
  detectVetUserLocation();
}

// ─── Geolocation ──────────────────────────────────────────────────────────────
function detectVetUserLocation() {
  const btn = document.getElementById('vetNearMeBtn');
  if (btn) btn.disabled = true;

  if (!navigator.geolocation) {
    showVetMarkers(vetData);
    if (btn) { btn.disabled = false; btn.textContent = '📍 Near Me'; }
    return;
  }

  navigator.geolocation.getCurrentPosition(
    pos => {
      vetUserLat = pos.coords.latitude;
      vetUserLng = pos.coords.longitude;
      placeVetUserMarker(vetUserLat, vetUserLng);
      vetMap.setView([vetUserLat, vetUserLng], 13);
      showVetMarkers(vetData);
      if (btn) { btn.disabled = false; btn.innerHTML = '📍 Near Me'; }
    },
    () => {
      showVetMarkers(vetData);
      if (btn) { btn.disabled = false; btn.innerHTML = '📍 Near Me'; }
    },
    { timeout: 8000 }
  );
}

function placeVetUserMarker(lat, lng) {
  if (vetUserMarker) vetMap.removeLayer(vetUserMarker);
  vetUserMarker = L.marker([lat, lng], { icon: makePulseIcon(), zIndexOffset: 1000 })
    .addTo(vetMap)
    .bindPopup('<b>📍 You are here</b>');
}

// ─── Data + Markers ───────────────────────────────────────────────────────────
async function loadVetMapData() {
  setMapLoading('vetMapWrapper', true);
  try {
    const res  = await apiFetch('/vets');
    vetData    = (res.data || []).filter(c => c.lat && c.lng);
    showVetMarkers(vetData);
  } catch (e) {
    console.error('Map load failed', e);
  }
  setMapLoading('vetMapWrapper', false);
}

function showVetMarkers(items) {
  vetCluster.clearLayers();

  // Filter by active type
  let filtered = items;
  if (activeMapType !== 'all') filtered = items.filter(c => c.type === activeMapType);

  // Sort nearest-first when we have user location
  if (vetUserLat !== null) {
    filtered = filtered
      .map(c => ({ ...c, _dist: haversineDistance(vetUserLat, vetUserLng, c.lat, c.lng) }))
      .sort((a, b) => a._dist - b._dist);
  }

  // Update counter badge
  const badge = document.getElementById('vetMapCount');
  if (badge) badge.textContent = `${filtered.length} shown`;

  filtered.forEach(c => {
    const dist = vetUserLat !== null
      ? `<div class="pg-popup-dist">📏 ${fmtDist(c._dist)} away</div>`
      : '';

    const popup = `
      <div class="pg-popup">
        <div class="pg-popup-badge ${c.type === 'vet_clinic' ? 'badge-blue' : 'badge-green'}">
          ${c.type === 'vet_clinic' ? '🏥 Vet Clinic' : '🛒 Pet Store'}
        </div>
        <h4>${c.name}</h4>
        ${dist}
        <div class="pg-popup-row">📍 ${c.address}</div>
        <div class="pg-popup-row">📞 ${c.contact}</div>
        ${c.timings ? `<div class="pg-popup-row">⏰ ${c.timings}</div>` : ''}
        ${c.description ? `<div class="pg-popup-desc">${c.description}</div>` : ''}
        <div class="pg-popup-actions">
          <a href="${googleMapsUrl(c.lat, c.lng)}" target="_blank" class="pg-popup-btn pg-btn-maps">
            🗺 Open in Google Maps
          </a>
          <a href="tel:${c.contact}" class="pg-popup-btn pg-btn-call">📞 Call</a>
        </div>
      </div>`;

    const icon   = c.type === 'pet_store' ? ICONS.pet_store : ICONS.vet_clinic;
    const marker = L.marker([c.lat, c.lng], { icon }).bindPopup(popup, { maxWidth: 280 });
    vetCluster.addLayer(marker);
  });

  // Fit map to markers + user
  const allLatLngs = filtered.filter(c => c.lat && c.lng).map(c => [c.lat, c.lng]);
  if (vetUserLat) allLatLngs.push([vetUserLat, vetUserLng]);
  if (allLatLngs.length > 1) vetMap.fitBounds(allLatLngs, { padding: [40, 40] });
}

// ─── Map type filter buttons ───────────────────────────────────────────────────
function setVetMapFilter(btn, type) {
  document.querySelectorAll('.pg-map-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeMapType = type;
  showVetMarkers(vetData);
}

// ─── Near Me button ───────────────────────────────────────────────────────────
function vetNearMe() {
  if (vetUserLat !== null) {
    vetMap.setView([vetUserLat, vetUserLng], 14);
  } else {
    detectVetUserLocation();
  }
}
