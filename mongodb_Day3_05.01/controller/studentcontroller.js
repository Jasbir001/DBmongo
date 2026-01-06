const student_model = require('../model/studentmodel')

class student
{
    async AddStudent(req,res)
    {
        if(req.method=='GET')
        {
            res.render('Addstudent')
        }
        else
        {
            try
            {
                const data = {
                    name:req.body.name,
                    roll:req.body.roll,
                    branch:req.body.branch
                }
                await student_model.create(data)
                res.render("Addstudent",{mesg:data.name+" Student Added Successfully"})
            }
            catch(err)
            {
                res.render("Addstudent",{mesg:err})
        
            }
            
        }
    }
    async DeleteStudent(req,res)
    {
        if(req.method=='GET')
        {
            res.render('deletestudent')
        }
        else{
            try{
                const data = {
                    roll: req.body.roll,
                }
                await student_model.findOneAndDelete(data)
           res.render("deletestudent",{mesg:"Roll "+data.roll+" is Student is Deleted Successfully"})
                
            }
            catch(err)
            {
                res.render("deletestudent",{mesg:err})

            }
        }
    }
    async DisplayStudent(req,res){
        try{
                const records = await student_model.find()    // all record fetch
                res.render("displaystudent",{record:records})
        }
        catch{
            res.render("displaystudent",{mesg:err})
        }
    }
    async SearchStu(req,res){
       if(req.method=='GET')
       {
        res.render("searchstudent")
       }
       else{
        try{
            const data=await student_model.findOne({roll:req.body.roll})
            if(data)
            {
                res.render("searchstudent",{record:data})
            }
            else{
                res.render("searchstudent",{record:req.body.roll})
            }
        }
        catch{
            res.render("searchstudent",{mesg:err+"No record found"})
        }
       }
    }
    async UpdateStu(req,res){
        if(req.method=='GET')
        {
            res.render("updatestudent")
        }
        else{
            try{
                const condt={roll:req.body.roll}
                const newdata= {name:req.body.name,branch:req.body.branch}
                const data =await student_model.findOneAndUpdate(condt,newdata)
                if(data)
                {
                    res.render("updatestudent",{mesg:"Student Update Successfully"})
                }
                else{
                    res.render("updatestudent",{mesg:"Roll Number Not Found for Update"})
                }
            }
            catch{
                res.render("updatestudent",{mesg:err})
            }
        }
    }
}

module.exports = new student;