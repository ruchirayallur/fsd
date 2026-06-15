const mongoose=require('mongoose');
const TicketSchema = new mongoose.Schema({
    title:String,
    description:String,
    createdBy:String,
    priority:{type:String,default:'Low'},
    statue:{type:String,default:'Open'},
    createdAt:{type:Date,default:Date.now}
});
module.exports=mongoose.model('Ticket',TicketSchema);