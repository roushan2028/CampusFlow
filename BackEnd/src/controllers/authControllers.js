const User = require("../model/user.js");
const jwt = require("jsonwebtoken");

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 24 * 60 * 60 * 1000,
};

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: "User already exist!!" });
    }

    const newUser = new User({
      name,
      email,
      password,
    });

    await newUser.save();

    const token = jwt.sign(
      {
        id: newUser._id,
        role: newUser.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("token", token, cookieOptions);

    return res.status(201).json({
      message: "User successfully registered",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (e) {
    return res.status(500).json({ message: "Server error", error: e.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userExist = await User.findOne({ email });

    if (!userExist) {
      return res.status(401).json({ message: "Invalid User or Password" });
    }

    const comparePassword = await userExist.comparePassword(password);

    if (!comparePassword) {
      return res.status(401).json({ message: "Invalid User or Password" });
    }
    const token = jwt.sign(
      {
        id: userExist._id,
        role: userExist.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("token", token, cookieOptions);

    return res.status(200).json({
      message: "User LoggedIn",
      user: {
        id: userExist._id,
        name: userExist.name,
        email: userExist.email,
        role: userExist.role,
      },
    });
  } catch (e) {
    return res.status(500).json({ message: "Server error", error: e.message });
  }
};

const getCurrUser = async (req, res) => {
  try {
    return res.status(200).json({
      message: "User authenticated",
      user: {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
      },
    });
  } catch (e) {
    return res.status(500).json({ message: e.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const { name, email } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;

    await user.save();

    return res.status(200).json({
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "error updating profile", error: error.message });
  }
};

const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return res.status(200).json({ message: "User Logged Out Successfully!" ,userid :req.user._id});
  } catch (e) {
    return res
      .status(500)
      .json({ message: "Error logging out", error: error.message });
  }
};

const changePassword = async(req,res) =>{
  try{

    const userId = req.user._id;

      const {currentPassword , newPassword,confirmPassword} =req.body;

      if(!currentPassword || !newPassword || !confirmPassword){
        return res.status(400).json({message:"Please fill all the required field"});
      }

      if(newPassword.length < 8 ){
        return res.status(400).json({message:"Password must be minimum 8 characters"});
      }

      if(newPassword !== confirmPassword){
        return res.status(400).json({message:"Password do not match"});
      }

      const user = await User.findById(userId);

      if(!user){
        return res.status(400).json({message:"User not found"});
      }

      const isPasswordCorrect = await user.comparePassword(currentPassword);

      if(!isPasswordCorrect){
        return res.status(400).json({message:"current password is not correct"});
      }

      user.password = newPassword;

      await user.save();

      return res.status(200).json({message:"Password successfully updated"});


  }catch(e){
    return res.status(500).json({message:e.message});
  }
}

module.exports = { registerUser, loginUser, getCurrUser, updateProfile, logout,changePassword };