import mongoose from "mongoose";



const mongoDb_URL = "mongodb+srv://geethumsp_db_user:6GVoRjaWyHGDGMrJ@cluster0.fdyhdx1.mongodb.net/";

//mongoose
const connectDB = async(req,res)=>{
   try {
    
    const connection = await mongoose.connect(mongoDb_URL);
    console.log("mongodb connected");
    return connection;
   } catch (error) {
    console.log(error);
    res.status(500).json({message:"MongoDB connection server error"});
   }

}

export default connectDB;