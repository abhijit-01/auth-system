import User from '../models/User.js'
import bcrypt from 'bcrypt';

const authUser = async(req,res)=>{
    const {username,email,password} = req.body;

    try {
        const existingUser = await User.findOne({email: email});
        if(existingUser){
            return  res.status(400).json({message: "User already exists with this email"});
        }

        let newUser = await User.create({
            username,
            email,
            password: await bcrypt.hash(password, 10)
        });

        res.status(201).json({message: "User registered successfully", user: newUser});
    } catch (error) {
        console.error("Error during user authentication:", error);
        res.status(500).json({message: "Internal server error"});
    }
}

export default authUser;