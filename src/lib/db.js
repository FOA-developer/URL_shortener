import mongoose from 'mongoose';

const ConnectDB = async() => {
  try{
    const connectInstance = await mongoose.connect(process.env.MONGODB_URI)
    console.log(`DB connected: ${connectInstance}`)
  }catch(error){
    console.log("connection failed")
    process.exit(1)
  }
}

export default ConnectDB;