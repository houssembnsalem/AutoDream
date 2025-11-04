const mongoose = require('mongoose');
const Vehicle = require('./src/models/Vehicle');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cardb';

const vehiclesToAdd = [
  {
    title: 'Mercedes-Benz GLC',
    price: 65000,
    year: 2023,
    mileage: 5000,
    image: 'https://images.unsplash.com/photo-1616455579100-2ceaa4c0d1f5?auto=format&fit=crop&w=420&q=80',
    transmission: 'Automatique',
    fuel_type: 'Hybride',
    category: 'SUV',
    location: 'Paris',
    status: 'available',
    description: 'Mercedes-Benz GLC luxueux, technologie de pointe et confort ultime.'
  },
  {
    title: 'Volkswagen Golf GTI',
    price: 32000,
    year: 2022,
    mileage: 18000,
    image: 'https://images.unsplash.com/photo-1619767617436-5a5d91ab43f2?auto=format&fit=crop&w=420&q=80',
    transmission: 'Manuelle',
    fuel_type: 'Essence',
    category: 'Compacte',
    location: 'Lyon',
    status: 'available',
    description: 'Volkswagen Golf GTI, parfaite pour les amateurs de performances et de style.'
  },
  {
    title: 'Nissan Leaf',
    price: 28000,
    year: 2021,
    mileage: 25000,
    image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b858fb?auto=format&fit=crop&w=420&q=80',
    transmission: 'Automatique',
    fuel_type: 'Électricité',
    category: 'Électrique',
    location: 'Marseille',
    status: 'available',
    description: 'Nissan Leaf 100% électrique, économique et respectueuse de l\'environnement.'
  },
  {
    title: 'Porsche 911 Carrera',
    price: 120000,
    year: 2023,
    mileage: 2000,
    image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=420&q=80',
    transmission: 'Automatique',
    fuel_type: 'Essence',
    category: 'Sport',
    location: 'Nice',
    status: 'available',
    description: 'Porsche 911 Carrera, l\'incarnation ultime de la performance et du luxe.'
  },
  {
    title: 'Citroën C4',
    price: 22000,
    year: 2020,
    mileage: 35000,
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=420&q=80',
    transmission: 'Manuelle',
    fuel_type: 'Diesel',
    category: 'Berline',
    location: 'Toulouse',
    status: 'available',
    description: 'Citroën C4, confortable et économique, idéale pour les trajets quotidiens.'
  }
];

async function addVehicles() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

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
