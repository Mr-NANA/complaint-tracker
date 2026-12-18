
// Connect to MongoDB Atlas using Mongoose
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log(`MongoDB connected: ${conn.connection.host}`);

    } catch (err) {
        console.error("MongoDB connection failed:", err.message);

        console.log("Please check the following:");
        console.log("1. MongoDB username and password are correct.");
        console.log("2. Your IP address is allowed in Atlas Network Access.");
        console.log("3. Your connection string is correct.");
        console.log("4. Special characters in your password are URL-encoded.");

        process.exit(1);
    }
};

module.exports = connectDB;
