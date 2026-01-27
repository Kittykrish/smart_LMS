import Course from "../models/CourseModel.js";

 export const getCourse = async(req,res) =>{
    try{
        //fetch the course from db
        const courses = await Course.find({}).populate('instructor','name').populate('category','name');
        res.status(200).json(courses);
    }catch(err){
        return res.status(500).json({message:"Server error"});

    }
}

export const getCourseById = async(req,res) =>{
    try{
        //fetch the course from db
        const course = await Course.findById(req.params.id).populate('instructor','name').populate('category','name');
        
        if(!course){
            return res.status(404).json({message:"Course not found"});
        }

        return res.status(200).json(course);
    }catch(err){
        return res.status(500).json({message:"Server error"});

    }

}