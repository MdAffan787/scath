const userModel = require("../models/userModel");
const cookie=require("cookie-parser");
const jwt=require("jsonwebtoken");


module.exports=async function (req,res,next){
     console.log("🧩 Cookies:", req.cookies);
    if(!req.cookies.token)
    {
        req.flash("error","You need to login");
        return res.redirect("/");
    }
    try{
        let decoded=jwt.verify(req.cookies.token,process.env.JWT_KEY);
        let user= await userModel
        .findOne({email:decoded.email})
        .select("-password");
        req.user=user;
        next();


    }
    catch(err){
        req.flash("error","This is catch");
        return res.redirect("/");
    }
}