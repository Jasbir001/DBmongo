const mongoose = require('mongoose')

const studenyschema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    roll:{
        type:Number,
        required:true,
        unique:true
    },
    branch:{
        type:String,
        required:true
    }
})

module.exports = mongoose.model('student',studenyschema)