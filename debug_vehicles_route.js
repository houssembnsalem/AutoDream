const express = require('express');
const mongoose = require('mongoose');
const Vehicle = require('./src/models/Vehicle');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cardb';

async function debugVehiclesRoute() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Manually retrieve vehicles
    const vehicles = await Vehicle.find();
    console.log('Total vehicles found:', vehicles.length);
    
    vehicles.forEach((vehicle, index) => {
      console.log(`Vehicle ${index + 1}:
      ID: ${vehicle._id}
      Title: ${vehicle.title}
      Price: ${vehicle.price}
      Year: ${vehicle.year}
      Image: ${vehicle.image}
      ---`);
    });

    // Simulate Express route behavior
    const mockRes = {
      json: (data) => console.log('Simulated JSON response:', data),
      status: (code) => {
        console.log(`Status code: ${code}`);
        return mockRes;
      }
    };

    try {
      const allVehicles = await Vehicle.find();
      mockRes.json(allVehicles);
    } catch (error) {
      mockRes.status(500).json({ message: error.message });
    }

  } catch (error) {
    console.error('Error in debugging:', error);
  } finally {
    await mongoose.disconnect();
  }
}

debugVehiclesRoute();
