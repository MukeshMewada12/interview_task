const express=require("express");
const dotenv=require("dotenv");
const db=require("./database")
const bodyparser=require("body-parser")
const router=require("./auth")
const cookies=require("cookie-parser")
dotenv.config();
const app=express();
app.use(cookies())
app.use(bodyparser.json())
app.use('/api',router)

const port=process.env.port || 5000;
app.listen(port,((eror)=>{
    if(eror)
    {
        console.log("Server not run",eror)
    }
    else{
        console.log("server run on the port number :"+port)
    }
}))


