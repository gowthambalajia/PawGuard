# 🐾 PAWGUARD
### AI-Assisted Centralized Web Application for Animal Emergency Response and Care Services

> **Final Year Computer Science Engineering Project**

---

## 📋 Project Overview

PawGuard is a full-stack web application that serves as a **centralized platform for animal welfare and emergency services** in India. It allows users to:

- 🚨 Access emergency helplines instantly
- 🐶 Browse and post pet adoption/sale listings
- 🏠 Find pet boarding facilities and shelters
- 🏥 Locate vet clinics and pet stores
- 🌿 Connect with verified animal welfare NGOs
- 🤖 Use an AI navigation chatbot (PawBot) for quick guidance

---

## 🛠 Tech Stack

| Layer       | Technology                              |
|-------------|----------------------------------------|
| Frontend    | HTML5, CSS3, Vanilla JavaScript         |
| Backend     | Node.js, Express.js                     |
| Database    | MongoDB with Mongoose ODM               |
| Architecture| MVC (Model–View–Controller)             |
| File Upload | Multer                                  |
| Environment | dotenv                                  |

---

## 📁 Folder Structure

```
pawguard/
├── client/                     # Frontend (static files)
│   ├── index.html              # Home page
│   ├── emergency.html          # Emergency helpline page
│   ├── pets.html               # Pet listings (adopt/buy/sell)
│   ├── boarding.html           # Boarding centers & shelters
│   ├── vet.html                # Vet clinics & pet stores
│   ├── trusts.html             # Animal welfare NGOs
│   ├── css/
│   │   └── style.css           # Global stylesheet
│   └── js/
│       ├── app.js              # Shared utilities & navbar
│       └── chatbot.js          # Rule-based navigation chatbot
│
└── server/                     # Backend (Node.js + Express)
    ├── server.js               # Main entry point
    ├── package.json
    ├── .env                    # Environment variables
    ├── config/
    │   └── db.js               # MongoDB connection
    ├── models/
    │   ├── Pet.js              # Pet listing schema
    │   ├── VetClinic.js        # Vet clinic / pet store schema
    │   └── BoardingCenter.js   # Boarding center / shelter schema
    ├── controllers/
    │   ├── petController.js    # Pet CRUD logic
    │   ├── vetController.js    # Vet CRUD logic
    │   └── boardingController.js # Boarding CRUD logic
    ├── routes/
    │   ├── petRoutes.js        # /api/pets endpoints
    │   ├── vetRoutes.js        # /api/vets endpoints
    │   └── boardingRoutes.js   # /api/boarding endpoints
    └── uploads/                # Uploaded pet images (auto-created)
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16 or higher
- MongoDB (local installation or MongoDB Atlas)
- VS Code (recommended)

### Installation & Setup

**1. Navigate to the server folder:**
```bash
cd server
```

**2. Install dependencies:**
```bash
npm install
```

**3. Configure environment variables:**

Edit `.env` file:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/animalCareDB
NODE_ENV=development
```

**4. Start MongoDB** (if using local):
```bash
mongod
```

**5. Start the server:**
```bash
npm start
# or for development with auto-reload:
npm run dev
```

**6. Seed the database** (first run — loads sample vet clinics & boarding centers):

Open in browser:
```
http://localhost:5000/api/seed
```

**7. Open the frontend:**

Open `client/index.html` in your browser, or simply visit:
```
http://localhost:5000
```

---

## 🌐 API Endpoints

### Pets
| Method | Endpoint         | Description            |
|--------|-----------------|------------------------|
| GET    | /api/pets        | Get all pet listings   |
| GET    | /api/pets/:id    | Get single listing     |
| POST   | /api/pets        | Create new listing (multipart/form-data with optional image) |
| DELETE | /api/pets/:id    | Soft-delete listing    |

### Vet Clinics
| Method | Endpoint         | Description            |
|--------|-----------------|------------------------|
| GET    | /api/vets        | Get all vets/stores    |
| GET    | /api/vets/:id    | Get single record      |
| POST   | /api/vets        | Add new vet/store      |
| DELETE | /api/vets/:id    | Remove listing         |

### Boarding Centers
| Method | Endpoint           | Description            |
|--------|-------------------|------------------------|
| GET    | /api/boarding      | Get all centers        |
| GET    | /api/boarding/:id  | Get single center      |
| POST   | /api/boarding      | Add new center         |
| DELETE | /api/boarding/:id  | Remove center          |

### Utility
| Method | Endpoint         | Description              |
|--------|-----------------|--------------------------|
| GET    | /api/health      | API health check         |
| GET    | /api/seed        | Seed sample data (demo)  |

---

## 🤖 Chatbot (PawBot) — Rule-Based Navigation

PawBot is a floating chatbot assistant available on all pages. It uses keyword matching to guide users.

| User Input Contains | Bot Action                          |
|--------------------|-------------------------------------|
| emergency, injured, accident | → Emergency page link + helpline |
| buy pet, adopt, adoption | → Pets listing page link       |
| vet, clinic, hospital, doctor | → Vet clinics page link      |
| trust, ngo, welfare | → Trusts page link                |
| boarding, shelter | → Boarding page link               |
| helpline, number, call | → All emergency numbers          |
| stray, abandoned | → Rescue instructions               |
| hello, hi | → Welcome message with quick menu   |

---

## 📊 Database Schemas

### Pet.js
```
breed, description, ownerContact, location, image, listingType (adoption/sell), isActive, timestamps
```

### VetClinic.js
```
name, address, contact, description, type (vet_clinic/pet_store), timings, isActive, timestamps
```

### BoardingCenter.js
```
name, address, contact, description, type (boarding/shelter/care_center), capacity, isActive, timestamps
```

---

## 🔮 Future Enhancements

- [ ] Google Maps API integration for real-time location-based search
- [ ] User authentication (JWT) for personal dashboards
- [ ] Push notifications for emergency alerts
- [ ] AI-powered chatbot using NLP (upgrade from rule-based)
- [ ] PWA support for mobile offline access
- [ ] Admin dashboard for managing all listings
- [ ] WhatsApp/SMS integration for emergency alerts
- [ ] Rating & review system for vets and boarding centers

---

## 📸 Screenshots

Open each HTML page in the browser after starting the server to see the UI.

---

## 👥 Team & Credits

**Project:** PAWGUARD — Final Year B.E. Computer Science Project  
**Platform:** PawGuard serves animals across Chennai and India  
**Emergency Partner:** Blue Cross of India (044-28351120)

---

## 📄 License

This project is developed for academic purposes as part of a Final Year Engineering Project.
