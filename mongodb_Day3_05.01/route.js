const express= require('express');
const myroute = express.Router();
const multer = require('multer');
const path = require('path');
const object = require('./controller/studentcontroller');





myroute.get('/',(req,res)=>{
    res.render('home')
})
myroute.use('/addstudent',(req,res)=>{
    object.AddStudent(req,res)
})

myroute.use('/updatestudent',(req,res)=>{
    object.UpdateStu(req,res)
})

myroute.use('/deletestudent',(req,res)=>{
    object.DeleteStudent(req,res)
})

myroute.use('/displaystudent',(req,res)=>{
    object.DisplayStudent(req,res)
})

myroute.use('/searchstudent',(req,res)=>{
    object.SearchStu(req,res)
})






module.exports= myroute;