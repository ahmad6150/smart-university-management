import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI;

export async function connectDatabase() {
  if (!uri) {
    throw new Error('Missing MONGODB_URI in environment');
  }

  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
    console.log('MongoDB connected');
  } catch (err) {
    const reason = err?.message || String(err);
    console.error('\n--- MongoDB connection failed ---');
    console.error(reason);
    console.error('\nNothing is listening on your database host/port (common: 127.0.0.1:27017).');
    console.error('Choose one:');
    console.error('  1) From project root, with Docker:  npm run mongo:up');
    console.error('  2) Install/start MongoDB Community as a Windows service');
    console.error('  3) Put a MongoDB Atlas URI in server/.env as MONGODB_URI\n');
    throw err;
  }
}
