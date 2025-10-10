require("dotenv").config();


const express = require('express');
const app=express();

const cookieParser=require('cookie-parser');
const path=require('path');
const expressSession=require('express-session');
const flash=require('connect-flash')
const mongoose  = require('mongoose');

app.use(cookieParser());
app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(express.static(path.join(__dirname,"public")));
app.use(
    expressSession({
        resave:false,
        saveUninitialized:false,
        secret:process.env.EXPRESS_SESSION_SECRET,
    }));
    app.use(flash());


const db = require('./config/mongooseConnect');
const indexRouter=require('./routes/index')
const ownersRouter=require('./routes/ownersRouter');
const usersRouter=require('./routes/usersRouter');
const productsRouter=require('./routes/productsRouter');




app.use("/",indexRouter);
app.use("/users",usersRouter);
app.use("/owners", ownersRouter);

app.use("/products",productsRouter);





app.listen(3000, function()
{
    console.log("its running!");
})
