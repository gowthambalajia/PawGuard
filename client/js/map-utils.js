/**
 * PawGuard – Shared Map Utilities
 * Leaflet + OpenStreetMap helpers used by all map pages.
 */

// ─── Haversine distance (km) ─────────────────────────────────────────────────
function haversineDistance(lat1, lng1, lat2, lng2) {
  const R   = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ─── Custom SVG icons ────────────────────────────────────────────────────────
function makeSvgIcon(emoji, color) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 52" width="40" height="52">
      <filter id="shadow"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.3"/></filter>
      <path d="M20 0C9 0 0 9 0 20c0 15 20 32 20 32S40 35 40 20C40 9 31 0 20 0z"
            fill="${color}" filter="url(#shadow)"/>
      <circle cx="20" cy="20" r="12" fill="white" opacity="0.95"/>
      <text x="20" y="25" text-anchor="middle" font-size="14">${emoji}</text>
    </svg>`;
  return L.divIcon({
    html: svg,
    className: '',
    iconSize:   [40, 52],
    iconAnchor: [20, 52],
    popupAnchor:[0, -54],
  });
}

const ICONS = {
  vet_clinic:   makeSvgIcon('🏥', '#1a56db'),
  pet_store:    makeSvgIcon('🛒', '#047857'),
  boarding:     makeSvgIcon('🏠', '#d97706'),
  shelter:      makeSvgIcon('🏚', '#dc2626'),
  care_center:  makeSvgIcon('💚', '#059669'),
  pet:          makeSvgIcon('🐾', '#7c3aed'),
  user:         null, // built separately as pulse marker
};

// ─── Animated pulse marker for user location ─────────────────────────────────
function makePulseIcon() {
  return L.divIcon({
    className: '',
    html: `<div class="pg-pulse-ring"></div><div class="pg-pulse-dot"></div>`,
    iconSize:   [24, 24],
    iconAnchor: [12, 12],
  });
}

// ─── Initialise Leaflet map ───────────────────────────────────────────────────
function initMap(containerId, center = [13.0827, 80.2707], zoom = 12) {
  const map = L.map(containerId, { zoomControl: true, attributionControl: true });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  }).addTo(map);
  map.setView(center, zoom);
  return map;
}

// ─── Add marker cluster group ─────────────────────────────────────────────────
function addClusterGroup(map) {
  const group = L.markerClusterGroup({
    showCoverageOnHover: false,
    maxClusterRadius: 60,
    iconCreateFunction(cluster) {
      const count = cluster.getChildCount();
      return L.divIcon({
        html: `<div class="pg-cluster"><span>${count}</span></div>`,
        className: '',
        iconSize: [44, 44],
      });
    },
  });
  map.addLayer(group);
  return group;
}

// ─── Google Maps URL ──────────────────────────────────────────────────────────
function googleMapsUrl(lat, lng, label) {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

// ─── Format distance label ────────────────────────────────────────────────────
function fmtDist(km) {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
}

// ─── Show map loading overlay ─────────────────────────────────────────────────
function setMapLoading(wrapperId, loading) {
  const el = document.getElementById(wrapperId);
  if (!el) return;
  const overlay = el.querySelector('.pg-map-overlay');
  if (overlay) overlay.style.display = loading ? 'flex' : 'none';
}
