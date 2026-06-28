/**
 * PawGuard – Seed Script with Chennai GPS Coordinates
 * Run: node server/seed.js
 *
 * Seeds VetClinic, BoardingCenter, and Pet collections
 * with realistic Chennai lat/lng coordinates for map display.
 */

require('dotenv').config();
const mongoose       = require('mongoose');
const VetClinic      = require('./models/VetClinic');
const BoardingCenter = require('./models/BoardingCenter');
const Pet            = require('./models/Pet');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ Connected to MongoDB');

  await VetClinic.deleteMany({});
  await BoardingCenter.deleteMany({});
  await Pet.deleteMany({});
  console.log('🧹 Cleared existing data');

  // ── VET CLINICS & PET STORES ──────────────────────────────────────────
  await VetClinic.insertMany([
    {
      name: 'Care Paws Veterinary Clinic',
      address: 'No. 14, Anna Salai, Chennai – 600002',
      contact: '+91 98400 12345',
      description: 'Full-service clinic specialising in dogs and cats. Vaccinations, surgery, dental care.',
      type: 'vet_clinic', timings: 'Mon–Sat: 9AM–8PM', location: 'Chennai',
      lat: 13.0650, lng: 80.2572,
    },
    {
      name: 'PetLife Animal Hospital',
      address: '23, T. Nagar, Chennai – 600017',
      contact: '+91 44 2433 8899',
      description: 'Advanced diagnostics, emergency care, and pet physiotherapy. 24-hour emergency helpline.',
      type: 'vet_clinic', timings: 'Open 24 hours', location: 'Chennai',
      lat: 13.0418, lng: 80.2341,
    },
    {
      name: 'Green Cross Vet Centre',
      address: '8, Velachery Main Road, Chennai – 600042',
      contact: '+91 94440 77654',
      description: 'Affordable veterinary consultation for all animals including street dogs and cats.',
      type: 'vet_clinic', timings: 'Mon–Sun: 8AM–9PM', location: 'Chennai',
      lat: 12.9816, lng: 80.2209,
    },
    {
      name: 'Paws & Heal Animal Clinic',
      address: 'Adyar, Chennai – 600020',
      contact: '+91 97890 44567',
      description: 'Comprehensive pet care including dermatology, orthopaedics and nutrition counselling.',
      type: 'vet_clinic', timings: 'Mon–Sat: 9AM–7PM', location: 'Chennai',
      lat: 13.0012, lng: 80.2565,
    },
    {
      name: 'Whiskers & Tails Pet Store',
      address: '55, OMR Road, Chennai – 600119',
      contact: '+91 95000 23456',
      description: 'Premium pet food, accessories, grooming products, and aquarium supplies.',
      type: 'pet_store', timings: 'Mon–Sun: 10AM–9PM', location: 'Chennai',
      lat: 12.9349, lng: 80.2284,
    },
    {
      name: 'PawShop Premium',
      address: '12, Nungambakkam High Road, Chennai – 600034',
      contact: '+91 44 2823 1122',
      description: 'Multi-brand pet food store stocking Royal Canin, Pedigree, Hills and more.',
      type: 'pet_store', timings: 'Mon–Sat: 9AM–7PM', location: 'Chennai',
      lat: 13.0569, lng: 80.2425,
    },
    {
      name: 'PetZone Express',
      address: 'Anna Nagar, Chennai – 600040',
      contact: '+91 98412 88001',
      description: 'One-stop pet supplies store with grooming services. Wide selection of toys and beds.',
      type: 'pet_store', timings: 'Mon–Sun: 9AM–9PM', location: 'Chennai',
      lat: 13.0891, lng: 80.2104,
    },
    {
      name: 'Bangalore Vet & Pet Care',
      address: 'MG Road, Bangalore – 560001',
      contact: '+91 80 4112 3456',
      description: 'Comprehensive vet services including grooming, dental, and emergency care.',
      type: 'vet_clinic', timings: 'Mon–Sat: 9AM–7PM', location: 'Bangalore',
      lat: 12.9757, lng: 77.6011,
    },
    {
      name: 'Hyderabad Animal Hospital',
      address: 'Banjara Hills, Hyderabad – 500034',
      contact: '+91 40 6677 8899',
      description: 'Full-service animal hospital with ICU and 24-hour emergency services.',
      type: 'vet_clinic', timings: 'Open 24 hours', location: 'Hyderabad',
      lat: 17.4156, lng: 78.4347,
    },
    {
      name: 'Coimbatore Pet Clinic',
      address: 'RS Puram, Coimbatore – 641002',
      contact: '+91 422 2345678',
      description: 'Trusted veterinary clinic serving Coimbatore and surrounding areas since 2005.',
      type: 'vet_clinic', timings: 'Mon–Sat: 8AM–8PM', location: 'Coimbatore',
      lat: 11.0044, lng: 76.9615,
    },
  ]);
  console.log('🏥 VetClinics & PetStores seeded');

  // ── BOARDING CENTERS ──────────────────────────────────────────────────
  await BoardingCenter.insertMany([
    {
      name: 'Happy Tails Pet Boarding',
      address: '45, ECR Road, Thiruvanmiyur, Chennai – 600041',
      contact: '+91 98401 56789',
      description: 'Luxury boarding with AC rooms, daily walks, and 24/7 CCTV monitoring.',
      services: 'AC rooms, daily walks, CCTV, grooming',
      type: 'boarding', capacity: 30, location: 'Chennai',
      lat: 12.9830, lng: 80.2674,
    },
    {
      name: 'Furry Friends Shelter',
      address: 'Ayanavaram, Chennai – 600023',
      contact: '+91 44 2661 4400',
      description: 'Animal shelter providing rehabilitation and adoption services for rescued animals.',
      services: 'Rehabilitation, adoption, veterinary care',
      type: 'shelter', capacity: 100, location: 'Chennai',
      lat: 13.1006, lng: 80.2279,
    },
    {
      name: 'Paws & Stay',
      address: 'Adyar, Chennai – 600020',
      contact: '+91 94440 99123',
      description: 'Affordable day boarding and overnight stays for dogs. Pickup and drop facility.',
      services: 'Day boarding, overnight, pickup & drop',
      type: 'boarding', capacity: 20, location: 'Chennai',
      lat: 13.0012, lng: 80.2500,
    },
    {
      name: 'Blue Cross Animal Care Centre',
      address: '1, Eldams Road, Alwarpet, Chennai – 600018',
      contact: '+91 44 2435 1301',
      description: 'Official care center operated by Blue Cross of India. Shelter, treatment, and adoption.',
      services: 'Shelter, treatment, adoption, neutering',
      type: 'care_center', capacity: 200, location: 'Chennai',
      lat: 13.0344, lng: 80.2508,
    },
    {
      name: 'Cozy Critters Boarding',
      address: 'Porur, Chennai – 600116',
      contact: '+91 98765 43210',
      description: 'Homely boarding with trained pet sitters. Special diet accommodation available.',
      services: 'Pet sitting, special diets, grooming',
      type: 'boarding', capacity: 15, location: 'Chennai',
      lat: 13.0358, lng: 80.1580,
    },
    {
      name: 'PawsHome Boarding & Daycare',
      address: 'Velachery, Chennai – 600042',
      contact: '+91 91500 77889',
      description: 'Spacious boarding facility with outdoor play areas and behavioural enrichment.',
      services: 'Outdoor play, behaviour training, grooming',
      type: 'boarding', capacity: 35, location: 'Chennai',
      lat: 12.9796, lng: 80.2204,
    },
    {
      name: 'Bangalore Pet Stay',
      address: 'Koramangala, Bangalore – 560034',
      contact: '+91 80 2555 6677',
      description: 'Premium pet boarding facility in Bangalore with outdoor play areas.',
      services: 'Outdoor play, grooming, day care',
      type: 'boarding', capacity: 40, location: 'Bangalore',
      lat: 12.9352, lng: 77.6245,
    },
    {
      name: 'Hyderabad Pet Shelter',
      address: 'Jubilee Hills, Hyderabad – 500033',
      contact: '+91 40 4444 5555',
      description: 'Modern pet care center with individual suites, pool, and enrichment programs.',
      services: 'Individual suites, swimming, enrichment',
      type: 'boarding', capacity: 50, location: 'Hyderabad',
      lat: 17.4239, lng: 78.4072,
    },
  ]);
  console.log('🏠 Boarding Centers seeded');

  // ── PET LISTINGS ──────────────────────────────────────────────────────
  await Pet.insertMany([
    {
      petType: 'Golden Retriever Puppy',
      shopName: 'Paws & Claws Pet Shop',
      licenseNumber: 'TN-PET-2023-1001',
      contactNumber: '+91 98412 34567',
      address: 'T. Nagar, Chennai',
      location: 'Chennai',
      description: '3-month-old golden retriever puppy, vaccinated and dewormed.',
      lat: 13.0418, lng: 80.2341,
    },
    {
      petType: 'Persian Cat',
      shopName: 'Royal Pets Chennai',
      licenseNumber: 'TN-PET-2023-1002',
      contactNumber: '+91 98765 12345',
      address: 'Anna Nagar, Chennai',
      location: 'Chennai',
      description: 'Pure-bred Persian kitten, 2 months old, extremely friendly.',
      lat: 13.0891, lng: 80.2104,
    },
    {
      petType: 'Beagle Puppy',
      shopName: 'Happy Paws Pet Shop',
      licenseNumber: 'TN-PET-2023-1003',
      contactNumber: '+91 97890 66778',
      address: 'Velachery, Chennai',
      location: 'Chennai',
      description: '4-month-old male Beagle. All vaccinations done. Loves kids.',
      lat: 12.9816, lng: 80.2209,
    },
    {
      petType: 'Indian Parrot (Alexandrine)',
      shopName: 'Bird World Chennai',
      licenseNumber: 'TN-PET-2023-1004',
      contactNumber: '+91 91765 33490',
      address: 'Nungambakkam, Chennai',
      location: 'Chennai',
      description: 'Talking Alexandrine parakeet, 6 months old, hand-tamed.',
      lat: 13.0569, lng: 80.2425,
    },
    {
      petType: 'Labrador',
      shopName: 'Bangalore Pet World',
      licenseNumber: 'KA-PET-2023-2001',
      contactNumber: '+91 80 9876 5432',
      address: 'Indiranagar, Bangalore',
      location: 'Bangalore',
      description: 'Male Labrador, 4 months, all vaccinations done.',
      lat: 12.9784, lng: 77.6408,
    },
    {
      petType: 'Aquarium Fishes (mixed lot)',
      shopName: 'Aqua World OMR',
      licenseNumber: 'TN-PET-2023-1005',
      contactNumber: '+91 95000 23456',
      address: 'OMR Road, Chennai',
      location: 'Chennai',
      description: 'Assorted tropical fish — guppies, mollies, tetras. Sold in pairs.',
      lat: 12.9349, lng: 80.2284,
    },
  ]);
  console.log('🐾 Pet Listings seeded');

  console.log('\n✅ All done! Database seeded with Chennai GPS coordinates.\n');
  await mongoose.disconnect();
}

seed().catch(err => {
  console.error('❌ Seeding failed:', err.message);
  process.exit(1);
});
