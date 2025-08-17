import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config()

const connectDB = async ()=>{
  try{
    const uri = process.env.MONGOURL as string;
    const connection =await  mongoose.connect(uri);
    console.log("Connection done")
  } catch(err){
    console.log(`Connection not done ${err}`)
  }
}

export default connectDB