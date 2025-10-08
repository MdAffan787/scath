const express = require('express');
const app=express();


const cookieParser=require('cookie-parser');
const path=require('path');
const mongoose  = require('mongoose');


const db = require('./config/mongooseConnect');
const ownersRouter=require('./routes/ownersRouter');
const usersRouter=require('./routes/usersRouter');
const productsRouter=require('./routes/productsRouter');


app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(express.static(path.join(__dirname,"public")));



app.use("/users",usersRouter);
app.use("/owners",ownersRouter);
app.use("/products",productsRouter);




app.listen(3000, function()
{
    console.log("its running!");
})
