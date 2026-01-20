import mongoose from "mongoose";
import dotenv from "dotenv";


// try{
//     const connected=await mongoose.connect('mongodb://127.0.0.1/my_database');
//     console.log("mongoose connected")
// }catch(err){
//     //console.log(err);
//     console.error(err);
// }

const connectDB = async ()=>{
    try{
        const connection = await mongoose.connect(process.env.MONGO_URI);
        console.log("mongoDB connected")
    }catch(err){
     // console.log(err);
        console.error(err);
}
}

export default connectDB;