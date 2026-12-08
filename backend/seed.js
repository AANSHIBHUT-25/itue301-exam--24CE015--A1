require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('./config/db');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');

const seedData = async () => {
  try {
    await connectDB();

    const hubs = [
      {
        name: 'Ahmedabad Central Hub',
        city: 'Ahmedabad',
        pincode: '380001',
        isOperational: true,
      },
      {
        name: 'Surat Textile Hub',
        city: 'Surat',
        pincode: '395003',
        isOperational: true,
      },
      {
        name: 'Vadodara Express Depot',
        city: 'Vadodara',
        pincode: '390001',
        isOperational: true,
      },
      {
        name: 'Rajkot Maintenance Hub',
        city: 'Rajkot',
        pincode: '360001',
        isOperational: false,
      },
    ];

    for (const hubData of hubs) {
      await Hub.findOneAndUpdate(
        { name: hubData.name },
        { $set: hubData },
        { upsert: true, new: true, runValidators: true }
      );
    }

    const customerPassword = await bcrypt.hash('Customer@123', 10);
    await Customer.findOneAndUpdate(
      { email: 'customer@swiftparcel.in' },
      {
        $setOnInsert: {
          name: 'Aarav Patel',
          email: 'customer@swiftparcel.in',
          password: customerPassword,
          phone: '9876543210',
          role: 'customer',
        },
      },
      { upsert: true, new: true, runValidators: true }
    );

    const agentPassword = await bcrypt.hash('Agent@123', 10);
    await Customer.findOneAndUpdate(
      { email: 'agent@swiftparcel.in' },
      {
        $setOnInsert: {
          name: 'Rohan Desai',
          email: 'agent@swiftparcel.in',
          password: agentPassword,
          phone: '9876501234',
          role: 'agent',
        },
      },
      { upsert: true, new: true, runValidators: true }
    );

    const totalHubs = await Hub.countDocuments();
    console.log(`Seed complete. Total hubs in database: ${totalHubs}`);
    console.log('Demo Customer -> email: customer@swiftparcel.in | password: Customer@123');
    console.log('Demo Agent    -> email: agent@swiftparcel.in    | password: Agent@123');
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedData();
