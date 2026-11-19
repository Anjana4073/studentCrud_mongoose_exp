import express from 'express';
import mongoose from 'mongoose';
import Student from '../models/student.js';

const router = express.Router();

//add student
router.post('/addStudent', async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.status(201).json({
            message: "student added successfully",
            student: student
        })
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
});

//get all students
router.get('/getStudents', async (req, res) => {
    try {
        const students = await Student.find();
        res.json({ students });
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }

})
//get single student

// Get single student
router.get('/getStudent/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({ student });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

//update student
router.put('/updateStudent/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
        res.json({
            message: "student update successfully",
            student: student
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
})
//delete a student
router.delete('/deleteStudnet/:id',async(req,res)=>{
    try{
        const student=await student.findByIdAndDelete(req.params.id);
if(!student){
     return res.status(404).json({
                message: "Student not found"
            });
}
res.json({
    message:"student delete successfully"
})
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
})
export default router;