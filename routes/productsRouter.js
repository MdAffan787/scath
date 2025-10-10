const express=require('express');
const router=express.Router();
const uplode=require("../config/multer");
const productModel=require("../models/productModel");

router.post("/create",uplode.single("image")  ,async function(req,res)
{    
    let{image,name,price,discount,bgcolor,panelcolor,textcolor,}=req.body;
   try
    {
   let product=await productModel.create({
image:req.file.buffer,
name:name,
price,
discount,
bgcolor,
panelcolor,
textcolor,
    })
    req.flash("success","product created sucsussfuly thank you")
    res.redirect("/owners/admin");
}
catch(err)
{
    res.send(err.massage);
}

});


module.exports=router;