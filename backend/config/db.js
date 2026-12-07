import mongoose from 'mongoose';

/**
 * Establishes connection to MongoDB using MONGO_URI from environment variables.
 * Targets the `student_management` database.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error('MONGO_URI is not defined in environment variables.');
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      dbName: 'student_management',
      serverSelectionTimeoutMS: 5000,
    });

    console.log(
      `MongoDB Connected: ${conn.connection.host} (Database: ${conn.connection.name})`
    );
    return conn;
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    throw error;
  }
};

export default connectDB;
