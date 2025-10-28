import express from "express";
import { allUsers, changePassword, forgotPassword, getUserById, login, logout, reVerify, signup, updateUser, verifyOTP, verifyToken } from "../controllers/auth.controller.js";
import { isAdmin, isAuthenticated } from "../middlewares/isAuthenticated.js";
import { singleUpload } from "../middlewares/multer.js";

const router = express.Router();

router.post('/signup',signup);
router.post('/verify',verifyToken);
router.post('/reverify',reVerify);
router.post('/login',login);
router.post("/logout",isAuthenticated,logout)
router.post("/forgot-password",forgotPassword)
router.post('/verify-otp/:email',verifyOTP);
router.post("/change-password/:email",changePassword);
router.get("/allusers",isAuthenticated,isAdmin,allUsers);
router.get("/getuser/:userId",getUserById);
router.put("/update/:id",isAuthenticated,singleUpload,updateUser);


export default router;