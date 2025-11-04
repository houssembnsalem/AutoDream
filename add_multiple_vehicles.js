const mongoose = require('mongoose');
const Vehicle = require('./src/models/Vehicle');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cardb';

const vehiclesToAdd = [
  {
    title: 'BMW X5',
    price: 55000,
    year: 2022,
    mileage: 25000,
    image: 'https://images.unsplash.com/photo-1605559424843-9e4868e45fe5?auto=format&fit=crop&w=420&q=80',
    transmission: 'Automatique',
    fuel_type: 'Essence',
    category: 'SUV',
    location: 'Paris',
    status: 'available',
    description: 'BMW X5 haut de gamme, parfait pour les familles et les amateurs de luxe.'
  },
  {
    title: 'Tesla Model 3',
    price: 45000,
    year: 2023,
    mileage: 10000,
    image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b858fb?auto=format&fit=crop&w=420&q=80',
    transmission: 'Électrique',
    fuel_type: 'Électricité',
    category: 'Berline',
    location: 'Lyon',
    status: 'available',
    description: 'Tesla Model 3, voiture électrique moderne avec technologie de pointe.'
  },
  {
    title: 'Audi A4',
    price: 35000,
    year: 2021,
    mileage: 40000,
    image: 'https://images.unsplash.com/photo-1605559424843-9e4868e45fe5?auto=format&fit=crop&w=420&q=80',
    transmission: 'Automatique',
    fuel_type: 'Diesel',
    category: 'Berline',
    location: 'Marseille',
    status: 'available',
    description: 'Audi A4 élégante, idéale pour les professionnels et les familles.'
  }
];

async function addVehicles() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing vehicles (optional)
    await Vehicle.deleteMany({});
    console.log('Existing vehicles cleared');

    // Add new vehicles
    const addedVehicles = await Vehicle.insertMany(vehiclesToAdd);
    console.log(`${addedVehicles.length} vehicles added successfully!`);
  } catch (error) {
    console.error('Error adding vehicles:', error);
  } finally {
    await mongoose.disconnect();
  }
}

addVehicles();
