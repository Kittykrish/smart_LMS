import fs from "fs";
import Category from "../models/CategoryModel.js";
import Course from "../models/CourseModel.js";
import User from "../models/UserModel.js";

const importData =async()=>{
   try{
     //clear a database 
    await Course.deleteMany({});
    await Category.deleteMany({});
    await User.deleteMany();


    // insert data 

    //insert usres data 
    const userData=fs.readFileSync(path.join(__dirname,'/data/users.json'),'utf-8');
    // const categoryData=fs.readFileSync(path.join(__dirname,'/data/categories.json'),'utf-8');
    // const courseData=fs.readFileSync(path.join(__dirname,'courses.json'),'utf-8');

    const userWithHashPassword=userData.map((user)=>{
        //crate password hash
        const salt=bcrypt.genSaltSync(10);
        const hashsedPassword=bcrypt.hashSync(user.password,salt);
        return {...user,password:hashsedPassword};
    });


    const createUsers = await User.insertMany(userWithHashPassword);

    const instructorUser = createUsers.find((user) =>user.role === 'instructor'); //to be used in course as a reference

    //inserrt category data
    const categoryData=fs.readFileSync(path.join(__dirname,'/data/categories.json'),'utf-8');
    const createdCategories = await Category.insertMany(userWithHashPassword);

    const webDevCategory = createdCategories.find((category) => category.name === 'web dev');

    //insert course data
    const course=[{
        title:"Complete Web Development Course",
        description:"Learn complete Web Development From Scratch",
        price: 100,
        instructor: instructorUser._id,
        category: webDevCategory._id
    }]

    await Course.insertMany(course);

    console.log("data is sucessfully added to database")
   }catch(err){
    console.error("error while adding data to db",err);
   }

   //removing data 
   const destroyData =()=>{
    //deletemany queries will go here
    console.log("data destroyed");
   }

   //logic to add script to seed file for ddifferent methods




}

