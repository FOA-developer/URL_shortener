import mongoose from 'mongoose';

let cached = global.mongoose ?? { conn: null, promise: null };
global.mongoose = cached;

const ConnectDB = async() => {
  try{
    if (cached.conn) return cached.conn;
    if (!cached.promise) {
      cached.promise = mongoose.connect(process.env.MONGODB_URI, {
        bufferCommands: false,
      });
    }
    cached.conn = await cached.promise;
    return cached.conn;
  }catch(error){
    console.error(`Connection Failed: ${error}`)
    cached.promise = null
    throw error;
  }
}

export default ConnectDB;