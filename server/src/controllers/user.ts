import type { Request, Response } from "express";
import { User } from "../models/user.js";
import asyncHandler from "../utils/asyncHandler.js";
import generateToken from "../utils/generateToken.js";
import type { AuthRequest } from "../middlewares/authMiddleware.js";
import { deleteImage, uploadSingleImage } from "../utils/cloudinary.js";
import bcrypt from 'bcrypt'
import { forgetPasswordEmailTemplate } from "../utils/emailTemplate.js";
import { sendEmail } from "../utils/sendEmail.js";
import crypto from 'crypto'

// @route post -> api/register
// @desc register user
// @access public
export const registerUser = asyncHandler(async(req : Request, res : Response)=>{
    const {name, email, password} = req.body;

    const existingUser = await User.findOne({email});

    if(existingUser){
        res.status(400);
        throw new Error("User is already exist with this email address.");
    }

    const user = await User.create({
        name,
        email,
        password
    });

    if(user){
        res.status(201).json({
            _id : user._id,
            name : user.name,
            email : user.email
        })
    }else{
        res.status(400);
        throw new Error("Something went wrong");
    }
});

// @route post -> api/login
// @desc existing user's account login
// @access public
export const loginUser = asyncHandler(async(req : Request, res : Response)=>{
    const {email, password} = req.body;

    const existingUser = await User.findOne({email});

    if(existingUser && (await existingUser.matchPassword(password))){
        generateToken(res, existingUser._id);
        res.status(200).json({
            _id : existingUser._id,
        })
    }else{
        res.status(401);
        throw new Error("Invalid credentials.")
    }
});

// @route post -> api/delete
// @desc clear token
// @access public
export const userLogout = asyncHandler(async(req : Request, res : Response)=>{
    res.cookie("token", "", {
        httpOnly : true,
        expires : new Date(0)
    });

    res.status(200).json({message : "User logout successfully"})
});

// @route post -> api/upload
// @desc update or upload user avator
// @access private
export const uploadAvator = asyncHandler(async(req : AuthRequest, res : Response)=>{
    const {user} = req
    const {image_url} = req.body

    const userDoc = await User.findById(user?._id);

    if(userDoc?.avator?.url){
        await deleteImage(userDoc.avator.public_alt);
    }

    const response = await uploadSingleImage(image_url, "fashion_vibe/avator")

    await User.findByIdAndUpdate(user?._id, {
        avator : {
            url : response.image_url,
            public_alt : response.public_alt
        }
    });

    res.status(200).json({message : "Avator upload successful!"});
});

// @route get -> api/me
// @desc get login user's infomation
// @access private
export const getUserInfo = asyncHandler(async(req : AuthRequest, res : Response)=>{
    const {user} = req

    const userInfo = await User.findById(user?._id).select("-password");

    res.status(200).json(userInfo);
});

// @route post -> api/update-email
// @desc update login user's email
// @access private
export const updateEmail = asyncHandler(async(req : AuthRequest, res : Response)=>{
    const {user} = req
    const {email} = req.body

    const existingEmail = await User.findOne({
        email
    });

    if(existingEmail){
        throw new Error("Email is already owned by other user.");
    }

    await User.findByIdAndUpdate(user?._id, {
        email
    });
    
    res.status(200).json({message : "User email updated."});
});

// @route post -> api/update-name
// @desc update login user's name
// @access private
export const updateName = asyncHandler(async(req : AuthRequest, res : Response)=>{
    const {user} = req
    const {name} = req.body

    await User.findByIdAndUpdate(user?._id,{
        name
    });

    res.status(200).json({message : "Profile name updated."})
});

// @route post -> api/update-password
// @desc update login user's password with old password
// @access private
export const updatePassword = asyncHandler(async(req : AuthRequest, res : Response)=>{
    const {user} = req
    const {oldPassword, newPassword} = req.body

    const existingUser = await User.findById(user?._id).select("+password");

    if(!existingUser){
        throw new Error("Something went wrong.")
    }

    const isPasswordMatch = await bcrypt.compare(oldPassword,existingUser.password);

    if(!isPasswordMatch){
        throw new Error("Old password is wrong.");
    }

    existingUser.password = newPassword;
    await existingUser.save();

    res.status(200).json({message : "Password updated."});
});

// @route post -> api/forgot-password
// @desc send email to user's own mail
// @access private
export const sendForgotPasswordEmail = asyncHandler(async(req : Request, res : Response)=>{
    const {email} = req.body;

    const existingUser = await User.findOne({email});

    if(!existingUser){
        throw new Error("This email is doesn't exist.");
    }
    
    const token = existingUser.generatePasswordResetToken();
    await existingUser.save();

    const resetPasswordUrl = `${process.env.CLIENT_URL}/reset-password/${token}`;
    const body = forgetPasswordEmailTemplate(resetPasswordUrl);

    try {
        await sendEmail({
        receiver_mail : existingUser?.email!,
        subject : "Password Reset - FASHION.COM",
        body,
    })
    } catch (error) {
        existingUser.resetPasswordToken = undefined,
        existingUser.resetPasswordExpire = undefined,
        await existingUser.save()
    }

    res.status(200).json({message : "Reset Password email send."});
});

// @route post -> api/reset-password/:token
// @desc change user password
// @access private
export const resetPassword = asyncHandler(async(req : AuthRequest, res : Response)=>{
    const {token} = req.params;
    const {newPassword} = req.body;

    if(typeof token !== "string"){
        throw new Error("Invalid token.")
    }

    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
    const user = await User.findOne({
        resetPasswordToken : hashedToken,
        resetPasswordExpire : {$gt : Date.now()}
    })

    if(!user){
        throw new Error("Invalid token, Request email again.")
    }

    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    res.status(200).json({message : "Password changed."})
})