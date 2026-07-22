import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
async function test() {
    console.log('Creating MongoMemoryServer...');
    try {
        const mongod = await MongoMemoryServer.create();
        const uri = mongod.getUri();
        console.log('MongoMemoryServer created successfully at:', uri);
        await mongoose.connect(uri);
        console.log('Mongoose connected successfully!');
        await mongoose.disconnect();
        await mongod.stop();
        console.log('Success!');
    }
    catch (err) {
        console.error('Error during test:', err);
    }
}
test();
