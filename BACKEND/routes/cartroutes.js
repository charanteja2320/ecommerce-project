const express=require("express");
const verifytoken=require("../midddleware/authmiddleware");
const router=express.Router();
const cart=require("../controllers/cartcontrollers");
router.get("/",verifytoken,cart.getcart);
router.post("/:pid",verifytoken,cart.addcart);
router.put("/decrease/:pid",verifytoken,cart.decreasequant);
router.put("/increase/:pid",verifytoken,cart.increasequant);
module.exports=router;