const express = require("express");

const router = express.Router();


// import controller
const {
    register,
    login
} = require("../controllers/authController");



// Register API

router.post(
    "/register",
    register
);



// Login API

router.post(
    "/login",
    login
);



module.exports = router;