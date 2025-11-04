// Script to add the BAIC X55 vehicle to the database
const mongoose = require('mongoose');
const Vehicle = require('./src/models/Vehicle');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cardb';

async function addVehicle() {
  await mongoose.connect(MONGO_URI);
  const vehicle = new Vehicle({
    title: 'BAIC X55',
    price: 35000,
    year: 2024,
    mileage: 0,
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?ixlib=rb-4.0.3&auto=format&fit=crop&w=420&q=80',
    transmission: 'Automatique',
    fuel_type: 'Essence',
    category: 'SUV',
    location: 'Paris',
    status: 'available',
    description: 'SUV moderne BAIC X55, neuf, toutes options, design futuriste.'
  });
  await vehicle.save();
  console.log('BAIC X55 ajouté avec succès !');
  await mongoose.disconnect();
}

addVehicle().catch(err => { console.error(err); process.exit(1); });
