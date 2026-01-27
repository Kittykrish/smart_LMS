import user from "../models/UserModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req,res) =>{
   try{
     // getting a user detaills
    const {name,email,password} = req.body;

    // checking user existing

    const userExists =  await user.findOne({email})

    if(userExists){
        return res.status(400).json({
            message:"User already exists"
        })
    }

    //creat a bcrypt password
    const salt = await bcrypt.genSalt(10);
    const hashsedPassword=await bcrypt.hash(password,salt);

    // if user not exist createa new user
    const newUser = new user({
        name:name,email:email,password:hashsedPassword
    })

    // saved user to db
    await newUser.save();

    //create a token and return 
    const payload ={
        user:{
            id:newUser.id,
            role:newUser.role
        }
    };

    //creating JWT token
    jwt.sign(
        payload,
        process.env.JWT_SECRET,
        {expiresIn: '7d' },
        (err,token) => {
            if(err) throw err;
            res.status(201).json({token})
        }
    )
   }catch(err){
    console.error(err.message);
    res.status(500).send("server error");
   }

}

export const loginUser = async (req,res) =>{
try{
     // getting a user detaills
    const {email,password} = req.body;

    // checking user existing

    const userOne =  await user.findOne({email})

    if(!userOne){
        return res.status(400).json({
            message:"User doest not exists"
        })
    }


    // macthing password
    const isMatch = await bcrypt.compare(password,userOne.password)
    if(!isMatch){
        return res.status(400).json({
            message:"Invalid credentials"
        })
    }


    //create a token and return 
    const payload ={
        user:{
            id:user.id,
            role:user.role
        }
    };

    //creating JWT token
    jwt.sign(
        payload,
        process.env.JWT_SECRET,
        {expiresIn: '7d' },
        (err,token) => {
            if(err) throw err;
            res.status(200).json({token})
        }
    )
   }catch(err){
    console.error(err.message);
    res.status(500).send("server error");
   }
    
     
}