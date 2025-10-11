const express=require('express');
const isLoggedin = require('../middleWare/isLoggedin');
const productModel = require('../models/productModel');
const userModel = require('../models/userModel');
const router=express.Router();

router.get('/',function(req,res)
{
    res.render("index.ejs",{ error: req.flash("error") || "" ,loggedin:false});
});
router.get('/shop',isLoggedin,async function(req,res)
{
  let products=await productModel.find();
  let success=req.flash("success");
    res.render("shop.ejs",{products,success});
})


router.get('/cart',isLoggedin,async function(req,res)
{
  let user=await userModel.findOne({email:req.user.email}).populate("cart");
  
    res.render("cart.ejs",{user});
})


router.get('/addtocart/:id',isLoggedin,async function(req,res)
{
  let user=await userModel.findOne({email:req.user.email});
  user.cart.push(req.params.id);
  await user.save();
  req.flash("success","Added to cart");
  res.redirect("/shop");
})
 
module.exports=router;