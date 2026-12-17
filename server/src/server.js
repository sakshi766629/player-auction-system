import express from "express"; import cors from "cors"; import dotenv from "dotenv"; import mongoose from "mongoose"; import fs from "fs";
import playerRoutes from "./routes/playerRoutes.js"; import teamRoutes from "./routes/teamRoutes.js"; import auctionRoutes from "./routes/auctionRoutes.js"; import tournamentRoutes from "./routes/tournamentRoutes.js"; import authRoutes from "./routes/authRoutes.js"; import auth from "./middleware/auth.js";
dotenv.config(); const app=express(); fs.mkdirSync("uploads",{recursive:true});
app.use(cors({origin:process.env.CLIENT_URL||true}));app.use(express.json());app.use("/uploads",express.static("uploads"));
app.get("/",(_req,res)=>res.json({message:"Player Auction API is running"}));
app.use("/api/auth",authRoutes);app.use("/api/players",auth,playerRoutes);app.use("/api/teams",auth,teamRoutes);app.use("/api/auction",auth,auctionRoutes);app.use("/api/tournament",auth,tournamentRoutes);
const PORT=process.env.PORT||5000;mongoose.connect(process.env.MONGO_URI||"mongodb://127.0.0.1:27017/player_auction").then(()=>app.listen(PORT,()=>console.log(`API running at http://localhost:${PORT}`))).catch(err=>{console.error("MongoDB connection failed:",err.message);process.exit(1);});
