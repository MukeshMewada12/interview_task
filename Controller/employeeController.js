const jwt=require("jsonwebtoken");
const employeeModel=require("../Model/employeeModel")
const dotenv=require("dotenv");
const bcrypt=require("bcrypt")
const { response } = require("express");
dotenv.config();
class employeeController{
 static async getLogin(req,res){
    try{
        const {email,password}=req.body;
        if(!email || !password)
        {
            return res.status(400).json({message:"Email and Password can not be empty"})
        }
        const result=await employeeModel.getLogin(email)
        if(result.length==0)
        {
             return res.status(401).json({message:"user not found"});
        }
 
        // const databasepassword=result[0].password;
        // if(password!=databasepassword)
        // {
        //    return res.status(400).json({message:"Password does not match"})
        // }
        const ismatch=await bcrypt.compare(password,result[0].password)
      if(!ismatch)
      {
        return res.status(200).json({message:"Password does not match"})
      }
       

        const token=jwt.sign({
            "email":result[0].email,
            "id":result[0].id,
            "role":result[0].role,


        },
        process.env.jwt_key
    )
    res.cookie('token',token)
  
    return res.status(200).json({message:"User login Successfully..",token:token})
    

    }
    catch(error)
    {
        console.log("Error : ",error);
        return res.status(500).json({message:"Internal server Error"})
        
        
    }
 }
 static async getSalary(req,res)
 {
    try{
       
        const {employee_id}=req.body;

  
        if(!employee_id)
        {
            return res.status(400).json({message:"employee id can not be empty"})
        }
        const result=await employeeModel.getSalary(employee_id);
        
        
        if(result.affectedRows>0)
        {
            return res.status(400).json({message:"User Data not found"})
        }
 
        const grosssalary=result[0].basic_salary+result[0].allowances+result[0].allowances;
        const dailywage=grosssalary/24;
        const fulldaysalary=dailywage;
        const halfdaysalary=dailywage/2;
        const fulldaysattendance=20;
        const halfdayattendance=4;
        const texdeduction=(result[0].basic_salary*result[0].tax_lab)/100;
        const pf=(result[0].basic_salary*result[0].pf)/100;
        const totalsalary=(fulldaysattendance*fulldaysalary)+(halfdayattendance*halfdaysalary);
        const netsalary=result[0].basic_salary-texdeduction-pf;

        return res.status(201).json({message:"Data fetch successfully",grosssalary:grosssalary,dailywage:dailywage,fulldaysalary:fulldaysalary,halfdaysalary:halfdaysalary,totalsalary:totalsalary,netsalary:netsalary})
        

    }
    catch(error)
    {
        console.log("Error : ",error);
        return res.status(500).json({message:"Internal Server Error"})
    }
 }

}
module.exports=employeeController;