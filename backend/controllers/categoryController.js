import Category from "../models/CategoryModel.js";

 export const getCategory = async(req,res) =>{
    try{
        //fetch the category from db
        const categories =  await Category.find({});
        res.status(200).json(categories);

    }catch(err){
        return res.status(500).json({message:"Server error"});

    }
}