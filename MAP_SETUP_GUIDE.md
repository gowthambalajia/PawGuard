# 🗺 PawGuard – Map Integration Setup Guide

## What was added

| File | What it does |
|------|-------------|
| `client/css/map.css` | All map styles (wrapper, popups, pulse marker, cluster bubble) |
| `client/js/map-utils.js` | Shared helpers: `initMap`, `haversineDistance`, icons, cluster, pulse marker |
| `client/js/map-vets.js` | Vet Clinics & Pet Stores map logic |
| `client/js/map-boarding.js` | Boarding Centers map logic |
| `client/js/map-pets.js` | Pet Listings map logic |
| `client/vet.html` | Updated – map section added |
| `client/boarding.html` | Updated – map section added |
| `client/pets.html` | Updated – map section added |
| `server/models/VetClinic.js` | Updated – `lat` and `lng` fields added |
| `server/models/BoardingCenter.js` | Updated – `lat` and `lng` fields added |
| `server/models/Pet.js` | Updated – `lat` and `lng` fields added |
| `server/seed.js` | New standalone seed script with Chennai GPS coordinates |

---

## Step 1 – Install / verify dependencies

No new server packages needed. Leaflet loads from CDN.

```bash
cd server
npm install          # if not already done
```

---

## Step 2 – Seed the database with GPS data

The original `/api/seed` route didn't include `lat`/`lng`. Use the new standalone script:

```bash
cd server
node seed.js
```

You should see:

```
✅ Connected to MongoDB
🧹 Cleared existing data
🏥 VetClinics & PetStores seeded
🏠 Boarding Centers seeded
🐾 Pet Listings seeded
✅ All done! Database seeded with Chennai GPS coordinates.
```

---

## Step 3 – Start the server

```bash
cd server
node server.js
# or
npm start
```

---

## Step 4 – Open the pages

| Page | URL |
|------|-----|
| Vet Clinics & Pet Stores | http://localhost:5000/vet.html |
| Boarding Centers | http://localhost:5000/boarding.html |
| Pet Listings | http://localhost:5000/pets.html |

Each page now has:
- An interactive Leaflet map below the cards
- Animated pulse dot for your current location
- Colour-coded SVG markers per type
- Marker clustering when markers overlap
- Popup with name, address, contact, distance, "Open in Google Maps" link
- "📍 Near Me" button to re-centre on your location
- Map type filter buttons independent from the card filters

---

## Adding your own records with GPS coordinates

When creating a VetClinic, BoardingCenter, or Pet via the API or seed, include:

```json
{
  "name": "My Clinic",
  "lat": 13.0827,
  "lng": 80.2707
}
```

Records **without** `lat`/`lng` are silently skipped by the map (cards still show them).

### Quick way to find coordinates

1. Open [maps.google.com](https://maps.google.com)
2. Right-click the location
3. Click the coordinates at the top of the context menu — they copy automatically

---

## Map features overview

### Per-page map logic

| Page | API called | Filter applied | Marker icon |
|------|-----------|---------------|-------------|
| vet.html | `/api/vets` | All, or `type=vet_clinic` / `type=pet_store` | 🏥 blue / 🛒 green |
| boarding.html | `/api/boarding` | All, boarding, shelter, care_center | 🏠 amber / 🏚 red / 💚 green |
| pets.html | `/api/pets` | All listings | 🐾 purple |

### Distance sorting

When geolocation is granted, all markers are sorted nearest-first and each popup shows the distance from your current location.

### Marker clustering

Nearby markers automatically cluster into a bubble showing the count. Clicking a cluster zooms in and expands it.

### "Open in Google Maps" button

Each popup has a button that opens the exact location in Google Maps in a new tab.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Map shows but no markers | Run `node seed.js` — existing records may lack lat/lng |
| Geolocation blocked | Browser blocked location; map still works without distance sorting |
| Map tiles not loading | Check internet connection; tiles come from openstreetmap.org |
| Leaflet script not loading | Check browser console for CDN errors; try different network |
| Marker cluster not working | Ensure both Leaflet AND MarkerCluster scripts loaded in order |

---

## Folder structure (new files only)

```
pawguard/
├── client/
│   ├── css/
│   │   └── map.css              ← NEW
│   ├── js/
│   │   ├── map-utils.js         ← NEW (shared)
│   │   ├── map-vets.js          ← NEW
│   │   ├── map-boarding.js      ← NEW
│   │   └── map-pets.js          ← NEW
│   ├── vet.html                 ← UPDATED
│   ├── boarding.html            ← UPDATED
│   └── pets.html                ← UPDATED
└── server/
    ├── models/
    │   ├── VetClinic.js         ← UPDATED (+lat, +lng)
    │   ├── BoardingCenter.js    ← UPDATED (+lat, +lng)
    │   └── Pet.js               ← UPDATED (+lat, +lng)
    └── seed.js                  ← NEW (with Chennai GPS data)
```
