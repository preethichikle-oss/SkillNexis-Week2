require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const port = Number(process.env.PORT) || 3000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/todo_list';

async function start() {
  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
    app.listen(port, () => console.log(`To-Do API listening on http://localhost:${port}`));
  } catch (error) {
    console.error(`Could not connect to MongoDB at ${mongoUri}: ${error.message}`);
    console.error('Start MongoDB locally or set MONGODB_URI in your .env file to a MongoDB Atlas connection string.');
    process.exit(1);
  }
}

start();
