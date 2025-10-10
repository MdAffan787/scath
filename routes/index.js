const express=require('express');
const isLoggedin = require('../middleWare/isLoggedin');
const productModel = require('../models/productModel');
const router=express.Router();

router.get('/',function(req,res)
{
    res.render("index.ejs",{ error: req.flash("error") || "" });
});
router.get('/shop',isLoggedin,async function(req,res)
{
  let products=await productModel.find();
  
    res.render("shop.ejs",{products});
})
 
module.exports=router;