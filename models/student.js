import mongoose from "mongoose";
const studentSchema=new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    age:{
        type:Number,
        require:true
    },
    email:{
        type:String,
        require:true,
        unique:true
    },
    course:{
        type:String,
        require:true
    }
})
 const student=mongoose.model('student',studentSchema);
 export default student;