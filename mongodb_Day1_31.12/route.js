const express= require('express');
const myroute = express.Router();
const multer = require('multer');
const path = require('path');
const stu_obj = require('./controller/studentcontroller');





myroute.get('/',(req,res)=>{
    res.render('home')
})
myroute.use('/addstudent',(req,res)=>{

})

myroute.use('/updatestudent',(req,res)=>{
    
})

myroute.use('/deletestudent',(req,res)=>{
    
})

myroute.use('/displaystudent',(req,res)=>{
    
})

myroute.use('/seacrhstudent',(req,res)=>{
    
})






module.exports=myroute;