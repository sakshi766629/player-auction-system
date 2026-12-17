import {Router} from "express"; import multer from "multer"; import path from "path"; import Tournament from "../models/Tournament.js";
const router=Router();const storage=multer.diskStorage({destination:"uploads/",filename:(_r,f,cb)=>cb(null,Date.now()+"-"+Math.round(Math.random()*1e9)+path.extname(f.originalname))});const upload=multer({storage,limits:{fileSize:8*1024*1024}});
router.get("/",async(_req,res)=>{try{let t=await Tournament.findOne();if(!t)t=await Tournament.create({});res.json(t);}catch(e){res.status(500).json({message:e.message});}});
router.put("/",upload.single("banner"),async(req,res)=>{try{let t=await Tournament.findOne();if(!t)t=new Tournament();for(const k of ["organizerName","contactNumber","location","tournamentDate","description","playerFee","teamFee","upiId"])if(req.body[k]!==undefined)t[k]=req.body[k];if(req.file)t.banner="/uploads/"+req.file.filename;await t.save();res.json(t);}catch(e){res.status(400).json({message:e.message});}});
export default router;
