require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const port = Number(process.env.PORT) || 3001;
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/user_authentication';

async function start() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    console.error('Set JWT_SECRET to a random value at least 32 characters long.');
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
    app.listen(port, () => console.log(`User Authentication API listening on http://localhost:${port}`));
  } catch (error) {
    console.error(`Could not connect to MongoDB at ${mongoUri}: ${error.message}`);
    console.error('Start MongoDB locally or set MONGODB_URI in your .env file.');
    process.exit(1);
  }
}

start();
