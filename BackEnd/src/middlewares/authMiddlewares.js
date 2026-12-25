const User = require("../model/user.js");
const jwt = require("jsonwebtoken")

const authMiddlewares = async(req,res,next) =>{
    try{
        const token = req.cookies.token;

    if(!token){
        return res.status(401).json({message:"No user found!!"})
    }

    const decorded = jwt.verify(token,process.env.JWT_SECRET);

    const user = await User.findById(decorded.id).select("-password");

    if(!user){
        return res.status(401).json({message:"User not found"});
    }
    req.user = user;
    next();

    }catch(e){
        return res.status(401).json({message:e.message});
    }


}

module.exports = authMiddlewares;