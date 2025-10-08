const express = require('express');
const router = express.Router();
const {registerUser}=require("../controllers/authController");
router.get("/", function(req, res) {
    res.render("index", { error: "" });

});
router.post("/register",registerUser);

module.exports = router;
