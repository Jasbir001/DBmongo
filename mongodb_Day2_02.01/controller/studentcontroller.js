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
           res.render("deletestudent",{mesg:"Roll "+data.roll+"is Student is Deleted Successfully"})
                
            }
            catch(err)
            {
                res.render("deletestudent",{mesg:err})

            }
        }
    }
}

module.exports = new student;