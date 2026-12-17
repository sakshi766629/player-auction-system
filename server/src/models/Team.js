import mongoose from "mongoose";
const teamSchema = new mongoose.Schema({
 name:{type:String,required:true,unique:true,trim:true}, owner:{type:String,default:""},
 captainName:{type:String,default:""}, captainPhone:{type:String,default:""},
 logo:{type:String,default:""}, registrationFee:{type:Number,default:0},
 paymentStatus:{type:String,enum:["Pending","Paid"],default:"Pending"},
 purse:{type:Number,default:10000}
},{timestamps:true});
export default mongoose.model("Team",teamSchema);
