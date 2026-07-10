const cart=require("../models/cartmodels");
const getcart=async(req,res)=>{
    try{
        const userid=req.user.id;
        const result=await cart.getcarts(userid);
        res.json(result);
    }
    catch(err){
        res.status(500).json(err);
    }
}
const addcart=async(req,res)=>{
    try{
        const userid=req.user.id;
        await cart.addtocart(req.params.pid,userid);
        res.json({
            message:"added succesfully"
        })
    }
    catch(err){
        res.status(500).json(err);

    }
}
const increasequant=async(req,res)=>{
    try{
        const userid=req.user.id;
        await cart.increasequantity(req.params.pid,userid);
        res.json({
            message:"quantity increased"
        });
    }
    catch(err){
        res.status(500).json(err);
    }
}
const decreasequant=async(req,res)=>{
    try{
        const userid=req.user.id;
        await cart.decreasequantity(req.params.pid,userid);
        res.json({
            message:"decreased"
        })
    }
    catch(err){
        res.status(500).json(err);
    }
}

module.exports={getcart,addcart,increasequant,decreasequant}