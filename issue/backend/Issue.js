const mongoose=require('mongoose');
const IssueSchema = new mongoose.Schema({
    title:String,
    issueid:String,
    owner:String,
    effort:String,
    status:{type:String,default:'Open'},
    due:{type:String,default:'Progress'},
    createdAt:{type:Date,default:Date.now}
});
module.exports=mongoose.model('Issue',IssueSchema);
