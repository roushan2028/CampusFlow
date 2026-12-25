const User = require("../model/user.js")
const jwt  = require("jsonwebtoken");

const cookieOptions = {
    httpOnly:true,
    secure:process.env.NODE_ENV === "production",
    sameSite:"lax",
    maxAge: 24*60*60*1000
}

const registerUser = async(req,res)=>{
    try{
        const {name,email,password} = req.body;

        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(409).json({message:"User already exist!!"});
        }


        const newUser = new User({
            name,
            email,
            password
        })

        await newUser.save();

        const token = jwt.sign(
            {
                id:newUser._id,
                role:newUser.role
            },
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
        )

        res.cookie("token",token,cookieOptions);

        return res.status(201).json({message:"User successfully registered",user:{
            id:newUser._id,
            name:newUser.name,
            email:newUser.email,
            role:newUser.role
        }});
    }catch(e){
        return res.status(500).json({message:"Server error" , error:e.message});
    }
}

const loginUser = async(req,res) =>{
    try{
        const {email,password} = req.body;

        const userExist = await User.findOne({email});

        if(!userExist){
            return res.status(401).json({message:"Invalid User or Password"});
        }

        const comparePassword = await userExist.comparePassword(password);

        if(!comparePassword){
            return res.status(401).json({message:"Invalid User or Password"});
        }
        const token = jwt.sign(
            {
                id:userExist._id,
                role:userExist.role
            },
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
        )

        res.cookie("token",token,cookieOptions)

        return res.status(200).json({message:"User LoggedIn",user:{
            id:userExist._id,
            name:userExist.name,
            email:userExist.email,
            role:userExist.role
        }});

    }catch(e){
        return res.status(500).json({message:"Server error" , error:e.message});
    }
}

const getCurrUser = async(req,res) => {
    try{
        return res.status(200).json({
            message:"User authenticated",
            user :{
                id:req.user.id,
                name:req.user.name,
                email:req.user.email,
                role:req.user.role
            }
        })
    }catch(e){
        return res.status(500).json({message:e.message});
    }
};

module.exports = {registerUser,loginUser,getCurrUser};