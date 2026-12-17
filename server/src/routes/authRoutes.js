import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
const router=express.Router();
const secret=()=>process.env.JWT_SECRET||"change-this-secret-before-deployment";
router.post("/signup",async(req,res)=>{try{const {name,email,password}=req.body;if(!name||!email||!password)return res.status(400).json({message:"Name, email and password are required."});if(password.length<6)return res.status(400).json({message:"Password must be at least 6 characters."});const normalized=email.trim().toLowerCase();if(await User.findOne({email:normalized}))return res.status(409).json({message:"An account with this email already exists. Please log in."});const user=await User.create({name,email:normalized,password:await bcrypt.hash(password,12)});const token=jwt.sign({id:user._id},secret(),{expiresIn:"7d"});res.status(201).json({token,user:{id:user._id,name:user.name,email:user.email}});}catch(e){res.status(500).json({message:"Could not create account."});}});
router.post("/login",async(req,res)=>{try{const {email,password}=req.body;const user=await User.findOne({email:String(email||"").trim().toLowerCase()});if(!user||!await bcrypt.compare(password||"",user.password))return res.status(401).json({message:"Invalid email or password."});const token=jwt.sign({id:user._id},secret(),{expiresIn:"7d"});res.json({token,user:{id:user._id,name:user.name,email:user.email}});}catch(e){res.status(500).json({message:"Could not log in."});}});
export default router;
