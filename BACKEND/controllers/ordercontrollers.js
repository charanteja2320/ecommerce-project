const orderModel = require("../models/ordermodels");

const checkout = async (req,res)=>{

    try{

        const userid = req.user.id;

        await orderModel.checkout(userid);

        res.json({

            message:"Order Placed Successfully"

        });

    }

    catch(err){

        res.status(500).json({

            message:err.message

        });

    }

}

module.exports={checkout};