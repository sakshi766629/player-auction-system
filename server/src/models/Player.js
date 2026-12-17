import mongoose from "mongoose";
const playerSchema = new mongoose.Schema({
 name:{type:String,required:true,trim:true}, age:{type:Number,default:18},
 role:{type:String,enum:["Batsman","Bowler","All-Rounder","Wicket Keeper"],default:"Batsman"},
 category:{type:String,default:"Open"}, photo:{type:String,default:""},
 registrationFee:{type:Number,default:0}, paymentStatus:{type:String,enum:["Pending","Paid"],default:"Pending"},
 status:{type:String,enum:["Available","Sold","Unsold"],default:"Available"},
 basePrice:{type:Number,default:500}, soldPrice:{type:Number,default:0},
 team:{type:mongoose.Schema.Types.ObjectId,ref:"Team",default:null}
},{timestamps:true});
export default mongoose.model("Player",playerSchema);
