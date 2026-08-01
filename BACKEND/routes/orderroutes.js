const express=require("express");
const verifyToken=require("../midddleware/authmiddleware");
const orderController=require("../controllers/ordercontrollers");
const router=express.Router();
router.post(
    "/checkout",
    verifyToken,
    orderController.checkout
);
router.get("/",verifyToken,orderController.getorders);
module.exports=router;