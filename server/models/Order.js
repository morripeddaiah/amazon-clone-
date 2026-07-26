const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    items:[
        {
            title:String,
            image:String,
            price:Number,
            quantity:Number
        }
    ],

    shippingAddress:{
        fullName:String,
        phone:String,
        address:String,
        city:String,
        state:String,
        pincode:String
    },

    paymentMethod:{
        type:String,
        default:"Cash on Delivery"
    },

    subtotal:Number,
    shipping:Number,
    tax:Number,
    total:Number,

    status:{
        type:String,
        default:"Pending"
    },

    estimatedDelivery:{
        type:String,
        default:""
    }

},
{
    timestamps:true
}
);

module.exports=mongoose.model("Order",orderSchema);
