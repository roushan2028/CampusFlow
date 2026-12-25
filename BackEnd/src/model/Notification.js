const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema({
    user :{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    title :{
        type:String,
        required:true
    },
    message:{
        type:String,
        required:true
    },
    type:{
        type:String,
        enum: ["booking_approved", "booking_rejected"],
        required:true
    },
    relatedBooking :{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Booking',
        required:true
    },
    isRead:{
        type : Boolean,
        default:false
    }
},{timestamps:true})

const Notification = mongoose.model("Notification",NotificationSchema);

module.exports = Notification;