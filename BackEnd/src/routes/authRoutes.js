const express = require('express');

const router = express.Router();

const {registerUser,loginUser, getCurrUser, updateProfile, logout, changePassword} = require("../controllers/authControllers.js");
const authMiddlewares = require('../middlewares/authMiddlewares.js');

router.post("/register",registerUser);

router.post("/login",loginUser);

router.get("/me",authMiddlewares,getCurrUser);

router.patch("/updateprofile",authMiddlewares,updateProfile);

router.post("/logout",authMiddlewares,logout);

router.patch("/changepassword",authMiddlewares,changePassword)

module.exports = router;