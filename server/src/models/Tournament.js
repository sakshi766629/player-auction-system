import mongoose from "mongoose";
const schema=new mongoose.Schema({
 organizerName:{type:String,default:"Tournament Organizer"},contactNumber:{type:String,default:""},
 location:{type:String,default:""},tournamentDate:{type:String,default:""},
 description:{type:String,default:""},banner:{type:String,default:""},
 playerFee:{type:Number,default:100},teamFee:{type:Number,default:500},
 upiId:{type:String,default:""}
},{timestamps:true});
export default mongoose.model("Tournament",schema);
