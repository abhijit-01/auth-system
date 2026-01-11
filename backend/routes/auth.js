import { Router } from "express";
import authUser from "../controllers/authController.js";
import loginUser from "../controllers/loginController.js";
import  logoutUser  from "../controllers/logoutController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const authRouter = Router();

authRouter.post("/register", authUser);
authRouter.post("/login", loginUser);
authRouter.get('/me',authMiddleware,(req,res)=>{
    res.json(req.user);
});
authRouter.post('/logout',logoutUser);

export default authRouter;
