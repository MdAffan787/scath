const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt=require("jsonwebtoken");
const { genrateToken}=require("../utils/genrateToken")



module.exports.registerUser=async function(req,res){
     try {
        let {fullName,  password, email } = req.body;

        // Hash the password before saving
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
    } catch (err) {
        console.error("❌ Error:", err.message);
        res.status(500).send("Server error");
    }
}