import mongoose from "mongoose";

const connectToDB = async ()=>{
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to DB Successfully")
  } 
  catch (error) {
    console.log("Error in connecting to Database",error);
    process.exit(1);
  }
}

export default connectToDB;
