import mongoose from "mongoose";
const {Schema}=mongoose

const Categoryschema = new Schema({
  name: {type:String, required:true,unique:true},
});

const Category = mongoose.model('Category', Categoryschema);
export default Category;