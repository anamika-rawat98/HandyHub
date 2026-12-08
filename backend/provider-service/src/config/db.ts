import mongoose from "mongoose";

const connectDB = async () => {
    const uri = process.env.MONGODB_URI;
    if(!uri) {
        throw new Error('MongoDB URI does not exist!')
    }
    try {
        await mongoose.connect(uri);
        console.log('Database connection is successful!')
    } catch (err) {
        console.log('Database connection failed!', err);
        throw err;
    }
}

export default connectDB;