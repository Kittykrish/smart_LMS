import mongoose from "mongoose";
const {Schema}=mongoose

const Userschema = new Schema({
  name: {type:String, required:true},
  email:{type:String,required:true,unique:true},
  password:{type:String, required:true},
  role:{type:String,enum:['student','instructor','admin'], default:"student"},
  });

const User = mongoose.model('User', Userschema);
export default User;