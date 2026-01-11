import jwt from "jsonwebtoken";


const logoutUser = (req,res)=>{
    res.clearCookie("token");
    res.status(200).json({message: "Logout successful"});
}

export default logoutUser;