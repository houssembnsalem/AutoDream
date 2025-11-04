const mongoose = require('mongoose');
const Vehicle = require('./src/models/Vehicle');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cardb';

async function verifyVehicles() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    const vehicles = await Vehicle.find();
    console.log('Total vehicles:', vehicles.length);
    
    vehicles.forEach((vehicle, index) => {
      console.log(`Vehicle ${index + 1}:
      Title: ${vehicle.title}
      Price: ${vehicle.price}
      Year: ${vehicle.year}
      Image: ${vehicle.image}
      ---`);
    });
  } catch (error) {
    console.error('Error verifying vehicles:', error);
  } finally {
    await mongoose.disconnect();
  }
}

verifyVehicles();
