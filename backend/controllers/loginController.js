import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const loginUser = async(req,res)=>{
    const {email,password} = req.body;  

    try {
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message: "Invalid email or password"});
        }

        const isPasswordValid = await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            return res.status(400).json({message: "Invalid email or password"});
        }

        let token = jwt.sign({ userId: user._id }, "secretKey");
        res.cookie("token", token, {httpOnly: true});
        res.status(200).json({message: "Login successful"});

    } catch (error) {
        console.error("Error during user login:", error);
        res.status(500).json({message: "Internal server error"});
    }
}

export default loginUser;