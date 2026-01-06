const mongoose = require('mongoose')

const connectDB =async() => {
    try
    {
        await mongoose.connect("mongodb://127.0.0.1:27017/studentdb");
        console.log("Database is Connect")
    }
    catch(err)
    {
        console.err(err)
    }
};
module.exports = connectDB