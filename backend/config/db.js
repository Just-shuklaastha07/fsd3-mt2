const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error('MONGODB_URI is missing from the environment');
        }

        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: 'CampusEventDB'
        });
        console.log(`MongoDB connected: ${mongoose.connection.name}`);
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;