const express= require('express');
const app=express();
const students=require('./students.json');

app.get('/students',(req,res)=>{
   const course=req.query.course;
   if(course){
    const filteredStudents=students.filter((student)=>student.major===course);
    res.json(filteredStudents);
   } else {
    res.json(students);
   }
})



app.listen(3000,()=>console.log('server is running on port 3000'));