const express=require('express');
const router=express.Router();
const userModel=require("./models/userModel");

router.get("/",function(req,res)
{
    res.render("index.ejs");
});
router.get("/register",async function(req,res)
{
    try{
        let{fullName,password,email}=req.body;
    let user=await userModel.create({
        fullName,
        password,
        email,
    })
    }
    catch (err){
console.log(err.message);
    }
});


module.exports=router;