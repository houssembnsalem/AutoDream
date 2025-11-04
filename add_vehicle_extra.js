// Script to add two more cars to the database for sale
const mongoose = require('mongoose');
const Vehicle = require('./src/models/Vehicle');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cardb';

async function addVehicles() {
  await mongoose.connect(MONGO_URI);

  const vehicles = [
    {
      title: 'Peugeot 3008',
      price: 27000,
      year: 2022,
      mileage: 15000,
      image: 'https://images.unsplash.com/photo-1511918984145-48de785d4c4e?auto=format&fit=crop&w=420&q=80',
      transmission: 'Automatique',
      fuel_type: 'Essence',
      category: 'SUV',
      location: 'Lyon',
      status: 'available',
      description: 'Peugeot 3008 en excellent état, faible kilométrage, toutes options.'
    },
    {
      title: 'Renault Clio V',
      price: 16500,
      year: 2021,
      mileage: 22000,
      image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=420&q=80',
      transmission: 'Manuelle',
      fuel_type: 'Diesel',
      category: 'Citadine',
      location: 'Marseille',
      status: 'available',
      description: 'Renault Clio V, très économique, idéale pour la ville, très bien entretenue.'
    }
  ];

  for (const data of vehicles) {
    const vehicle = new Vehicle(data);
    await vehicle.save();
    console.log(`${data.title} ajouté avec succès !`);
  }

  await mongoose.disconnect();
}

addVehicles().catch(err => { console.error(err); process.exit(1); });
