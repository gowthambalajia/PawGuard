require('dotenv').config();
const express      = require('express');
const cors         = require('cors');
const path         = require('path');
const session      = require('express-session');
const MongoStore   = require('connect-mongo');
const connectDB    = require('./config/db');

// Connect to MongoDB
connectDB();

const app = express();

// ─── Session ──────────────────────────────────────────────────────────────────
app.use(session({
  secret: process.env.SESSION_SECRET || 'pawguard_secret',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: {
    maxAge: 1000 * 60 * 60 * 24, // 1 day
    httpOnly: true,
    sameSite: 'lax',
  },
}));

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, '../client')));

// ─── Login page route (public) ────────────────────────────────────────────────
app.get('/login.html', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/login.html'));
});

// ─── Auth Routes (public) ─────────────────────────────────────────────────────
app.use('/api/auth', require('./routes/authRoutes'));

// ─── Protected API Routes ─────────────────────────────────────────────────────
app.use('/api/pets',     require('./routes/petRoutes'));
app.use('/api/vets',     require('./routes/vetRoutes'));
app.use('/api/boarding', require('./routes/boardingRoutes'));

// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'PAWGUARD API is running 🐾', timestamp: new Date() });
});

// ─── Seed Route (quick API version — use server/seed.js for full lat/lng data) ─
app.get('/api/seed', async (req, res) => {
  try {
    const VetClinic     = require('./models/VetClinic');
    const BoardingCenter = require('./models/BoardingCenter');
    const Pet           = require('./models/Pet');

    await VetClinic.deleteMany({});
    await BoardingCenter.deleteMany({});
    await Pet.deleteMany({});

    await VetClinic.insertMany([
      { name: 'Care Paws Veterinary Clinic',  address: 'No. 14, Anna Salai, Chennai – 600002',             contact: '+91 98400 12345', description: 'Full-service clinic specialising in dogs and cats. Offers vaccinations, surgery, and dental care.', type: 'vet_clinic', timings: 'Mon–Sat: 9AM–8PM', location: 'Chennai' },
      { name: 'PetLife Animal Hospital',       address: '23, T. Nagar, Chennai – 600017',                   contact: '+91 44 2433 8899', description: 'Advanced diagnostics, emergency care, and pet physiotherapy. 24-hour emergency helpline.', type: 'vet_clinic', timings: 'Open 24 hours', location: 'Chennai' },
      { name: 'Green Cross Vet Centre',        address: '8, Velachery Main Road, Chennai – 600042',         contact: '+91 94440 77654', description: 'Affordable veterinary consultation for all animals including street dogs and cats.', type: 'vet_clinic', timings: 'Mon–Sun: 8AM–9PM', location: 'Chennai' },
      { name: 'Whiskers & Tails Pet Store',    address: '55, OMR Road, Chennai – 600119',                   contact: '+91 95000 23456', description: 'Premium pet food, accessories, grooming products, and aquarium supplies.', type: 'pet_store', timings: 'Mon–Sun: 10AM–9PM', location: 'Chennai' },
      { name: 'PawShop Premium',               address: '12, Nungambakkam High Road, Chennai – 600034',     contact: '+91 44 2823 1122', description: 'Multi-brand pet food store stocking Royal Canin, Pedigree, Hills and more.', type: 'pet_store', timings: 'Mon–Sat: 9AM–7PM', location: 'Chennai' },
      { name: 'Bangalore Vet & Pet Care',      address: 'MG Road, Bangalore – 560001',                      contact: '+91 80 4112 3456', description: 'Comprehensive vet services including grooming, dental, and emergency care.', type: 'vet_clinic', timings: 'Mon–Sat: 9AM–7PM', location: 'Bangalore' },
      { name: 'Hyderabad Animal Hospital',     address: 'Banjara Hills, Hyderabad – 500034',                contact: '+91 40 6677 8899', description: 'Full-service animal hospital with ICU and 24-hour emergency services.', type: 'vet_clinic', timings: 'Open 24 hours', location: 'Hyderabad' },
      { name: 'Coimbatore Pet Clinic',         address: 'RS Puram, Coimbatore – 641002',                    contact: '+91 422 2345678', description: 'Trusted veterinary clinic serving Coimbatore and surrounding areas since 2005.', type: 'vet_clinic', timings: 'Mon–Sat: 8AM–8PM', location: 'Coimbatore' },
    ]);

    await BoardingCenter.insertMany([
      { name: 'Happy Tails Pet Boarding',    address: '45, ECR Road, Thiruvanmiyur, Chennai – 600041', contact: '+91 98401 56789', description: 'Luxury boarding with AC rooms, daily walks, and 24/7 CCTV monitoring.', services: 'AC rooms, daily walks, CCTV, grooming', type: 'boarding',     capacity: 30, location: 'Chennai' },
      { name: 'Furry Friends Shelter',        address: 'Ayanavaram, Chennai – 600023',                  contact: '+91 44 2661 4400', description: 'Animal shelter providing rehabilitation and adoption services for rescued animals.', services: 'Rehabilitation, adoption, veterinary care', type: 'shelter',      capacity: 100, location: 'Chennai' },
      { name: 'Paws & Stay',                  address: 'Adyar, Chennai – 600020',                       contact: '+91 94440 99123', description: 'Affordable day boarding and overnight stays for dogs. Pickup and drop facility.', services: 'Day boarding, overnight, pickup & drop', type: 'boarding',     capacity: 20, location: 'Chennai' },
      { name: 'Blue Cross Animal Care Centre',address: '1, Eldams Road, Alwarpet, Chennai – 600018',    contact: '+91 44 2435 1301', description: 'Official care center operated by Blue Cross of India. Shelter, treatment, and adoption.', services: 'Shelter, treatment, adoption, neutering', type: 'care_center', capacity: 200, location: 'Chennai' },
      { name: 'Cozy Critters Boarding',       address: 'Porur, Chennai – 600116',                       contact: '+91 98765 43210', description: 'Homely boarding with trained pet sitters. Special diet accommodation available.', services: 'Pet sitting, special diets, grooming', type: 'boarding',     capacity: 15, location: 'Chennai' },
      { name: 'Bangalore Pet Stay',           address: 'Koramangala, Bangalore – 560034',               contact: '+91 80 2555 6677', description: 'Premium pet boarding facility in Bangalore with outdoor play areas.', services: 'Outdoor play, grooming, day care', type: 'boarding',     capacity: 40, location: 'Bangalore' },
      { name: 'Hyderabad Pet Shelter',        address: 'Jubilee Hills, Hyderabad – 500033',             contact: '+91 40 4444 5555', description: 'Modern pet care center with individual suites, pool, and enrichment programs.', services: 'Individual suites, swimming, enrichment', type: 'boarding',     capacity: 50, location: 'Hyderabad' },
    ]);

    await Pet.insertMany([
      { petType: 'Golden Retriever Puppy', shopName: 'Paws & Claws Pet Shop', licenseNumber: 'TN-PET-2023-1001', contactNumber: '+91 98412 34567', address: 'T. Nagar, Chennai', location: 'Chennai', description: '3-month-old golden retriever puppy, vaccinated and dewormed.' },
      { petType: 'Persian Cat',            shopName: 'Royal Pets Chennai',    licenseNumber: 'TN-PET-2023-1002', contactNumber: '+91 98765 12345', address: 'Anna Nagar, Chennai', location: 'Chennai', description: 'Pure-bred Persian kitten, 2 months old, extremely friendly.' },
      { petType: 'Labrador',               shopName: 'Bangalore Pet World',   licenseNumber: 'KA-PET-2023-2001', contactNumber: '+91 80 9876 5432', address: 'Indiranagar, Bangalore', location: 'Bangalore', description: 'Male Labrador, 4 months, all vaccinations done.' },
    ]);

    res.json({ success: true, message: '✅ Database seeded successfully!' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Seeding failed', error: err.message });
  }
});

// ─── Serve Frontend ───────────────────────────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/index.html'));
});

// ─── Error Handler ────────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);
  res.status(err.status || 500).json({ success: false, message: err.message || 'Internal Server Error' });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🐾 PAWGUARD Server running on http://localhost:${PORT}`);
  console.log(`🔐 Auth enabled — session-based`);
  console.log(`🌱 Seed: http://localhost:${PORT}/api/seed\n`);
});
