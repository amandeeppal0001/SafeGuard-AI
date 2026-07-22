import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { MongoMemoryServer } from 'mongodb-memory-server';
dotenv.config();
let mongod = null;
const connectDB = async () => {
    try {
        const connStr = process.env.MONGODB_URI;
        if (!connStr) {
            throw new Error('MONGODB_URI is not defined in environment');
        }
        console.log(`Attempting to connect to MongoDB Atlas...`);
        const conn = await mongoose.connect(connStr, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log(`MongoDB Connected (Atlas): ${conn.connection.host}`);
    }
    catch (error) {
        console.warn(`MongoDB Atlas connection failed: ${error.message || error}`);
        console.log(`Falling back to In-Memory MongoDB Server...`);
        try {
            mongod = await MongoMemoryServer.create();
            const uri = mongod.getUri();
            console.log(`Starting in-memory database at ${uri}`);
            const conn = await mongoose.connect(uri);
            console.log(`MongoDB Connected (In-Memory): ${conn.connection.host}`);
        }
        catch (memError) {
            console.error(`In-Memory MongoDB failed to start: ${memError.message || memError}`);
            process.exit(1);
        }
    }
};
export default connectDB;
