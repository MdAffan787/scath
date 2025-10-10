const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt=require("jsonwebtoken");

const { genrateToken}=require("../utils/genrateToken")



module.exports.registerUser=async function(req,res){
     try {
        
        let {fullName,  password, email } = req.body;
        let user=await userModel.findOne({email});

        // Hash the password before saving
        if(!user){
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        let user = await userModel.create({
           fullName,
            password: hash,
            email,
        });

       let token= genrateToken(user);
       res.cookie("token",token);
        res.status(201).send("User registered successfully");
    }
    else{
        res.send("You Alrady have an account. Pleade login");
    }
    } catch (err) {
        console.error("❌ Error:", err.message);
        res.status(500).send("Server error");
    }
}

module.exports.loginUser=async function(req,res){
    let{email,password}=req.body;
    let user=await userModel.findOne({email});
    if(!user)return res.send("email or password in correct.");
    bcrypt.compare(password, user.password,function(err,result)
{
    if(result){
         let token= genrateToken(user);
       res.cookie("token",token);
        res.status(201).send("You are loggedin");
    }
    else return res.send("email or password in correct.");
})

};

module.exports.logout=function(req,res){
    res.cookie("token","");
    res.redirect('/');

}