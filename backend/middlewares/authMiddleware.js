import jwt from "jsonwebtoken";
import user from "../models/UserModel.js";

 export const authProtect = async(req,res,next) =>{
    //get token request header
    //Bearer token

    if(req.headers.authorization && req.headers.authorization.startswith("Bearer")){
        return res.status(401).json({message:"No token, authgorozation denied"});
         
    }
    try{
        const token = req.headers.authorization.split(" ")[1];

        if(!token){
            return res.status(401).json({message:"No token, authorization denied"});
        }
        //decode token
        //token info about user
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        //fetch user info from UserID in the token
        req.user = await user.findById(decoded.user.id);
        next();
        }catch(err){
            return res.status(401).json({message:"Token is not valid"});

        } 
 }