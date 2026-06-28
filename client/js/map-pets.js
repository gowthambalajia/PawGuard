/**
 * PawGuard – Pet Listings Map
 * Handles the interactive map on pets.html
 */

let petMap        = null;
let petCluster    = null;
let petUserMarker = null;
let petUserLat    = null;
let petUserLng    = null;
let petMapData    = [];

function initPetMap() {
  petMap     = initMap('petMapContainer');
  petCluster = addClusterGroup(petMap);
  detectPetUserLocation();
}

function detectPetUserLocation() {
  const btn = document.getElementById('petNearMeBtn');
  if (btn) btn.disabled = true;

  if (!navigator.geolocation) {
    showPetMarkers(petMapData);
    if (btn) btn.disabled = false;
    return;
  }

  navigator.geolocation.getCurrentPosition(
    pos => {
      petUserLat = pos.coords.latitude;
      petUserLng = pos.coords.longitude;
      placePetUserMarker(petUserLat, petUserLng);
      petMap.setView([petUserLat, petUserLng], 13);
      showPetMarkers(petMapData);
      if (btn) btn.disabled = false;
    },
    () => {
      showPetMarkers(petMapData);
      if (btn) btn.disabled = false;
    },
    { timeout: 8000 }
  );
}

function placePetUserMarker(lat, lng) {
  if (petUserMarker) petMap.removeLayer(petUserMarker);
  petUserMarker = L.marker([lat, lng], { icon: makePulseIcon(), zIndexOffset: 1000 })
    .addTo(petMap)
    .bindPopup('<b>📍 You are here</b>');
}

async function loadPetMapData() {
  setMapLoading('petMapWrapper', true);
  try {
    const res  = await apiFetch('/pets');
    petMapData = (res.data || []).filter(p => p.lat && p.lng);
    showPetMarkers(petMapData);
  } catch (e) {
    console.error('Pet map load failed', e);
  }
  setMapLoading('petMapWrapper', false);
}

function showPetMarkers(items) {
  petCluster.clearLayers();

  let sorted = [...items];
  if (petUserLat !== null) {
    sorted = sorted
      .map(p => ({ ...p, _dist: haversineDistance(petUserLat, petUserLng, p.lat, p.lng) }))
      .sort((a, b) => a._dist - b._dist);
  }

  const badge = document.getElementById('petMapCount');
  if (badge) badge.textContent = `${sorted.length} shown`;

  sorted.forEach(p => {
    const dist = petUserLat !== null
      ? `<div class="pg-popup-dist">📏 ${fmtDist(p._dist)} away</div>`
      : '';

    const popup = `
      <div class="pg-popup">
        <div class="pg-popup-badge badge-purple">🐾 Pet Listing</div>
        <h4>${p.petType}</h4>
        ${dist}
        <div class="pg-popup-row">🏪 ${p.shopName}</div>
        <div class="pg-popup-row">📍 ${p.address}</div>
        <div class="pg-popup-row">📞 ${p.contactNumber}</div>
        ${p.description ? `<div class="pg-popup-desc">${p.description}</div>` : ''}
        <div class="pg-popup-actions">
          <a href="${googleMapsUrl(p.lat, p.lng)}" target="_blank" class="pg-popup-btn pg-btn-maps">
            🗺 Open in Google Maps
          </a>
          <a href="tel:${p.contactNumber}" class="pg-popup-btn pg-btn-call">📞 Call</a>
        </div>
      </div>`;

    const marker = L.marker([p.lat, p.lng], { icon: ICONS.pet }).bindPopup(popup, { maxWidth: 280 });
    petCluster.addLayer(marker);
  });

  const allLatLngs = sorted.filter(p => p.lat && p.lng).map(p => [p.lat, p.lng]);
  if (petUserLat) allLatLngs.push([petUserLat, petUserLng]);
  if (allLatLngs.length > 1) petMap.fitBounds(allLatLngs, { padding: [40, 40] });
}

function petNearMe() {
  if (petUserLat !== null) {
    petMap.setView([petUserLat, petUserLng], 14);
  } else {
    detectPetUserLocation();
  }
}
