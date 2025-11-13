const express=require("express");
const employeeController=require("./Controller/employeeController");
const dotenv=require("dotenv")
const Router=express.Router();
const cookies=require("cookie-parser")
const jwt = require('jsonwebtoken');
dotenv.config();



const protect = async (req, res, next) => {
  try {


     const token = req.cookies.token || (req.headers.authorization && req.headers.authorization.split(' ')[1]);

    if (!token) {
      return res.status(401).json({ message: 'No token, authorization denied test' });
    }
    jwt.verify(token, process.env.jwt_key, (err, decoded) => {
      if (err) {
        return res.status(403).json({ message: 'Token is not valid' });
      }
      req.user = decoded;
   
      next();
    });
  } catch (error) {
    console.error('Error during token verification: ', error);
    res.status(500).json({ message: 'Server error during token verification' });
  }
};

const adminauth = async (req, res, next) => {
    if(req.user.role=='admin')
    {
        return next();
    }
    else{
        return res.status(401).json({message:"not Authorized"})
    }
}
const hrauth = async (req, res, next) => {

    if(req.user.role=='hr')
    {
        return next();
    }
    else{
        return res.status(401).json({message:"not Authorized"})
    }
}

const userauth = async (req, res, next) => {
    if(req.user.role=='employee')
    {
        return next();
    }
    else{
        return res.status(401).json({message:"not Authorized"})
    }
}

Router.get("/login",employeeController.getLogin);
Router.get("/getsalary",protect,hrauth,employeeController.getSalary);
module.exports=Router;
