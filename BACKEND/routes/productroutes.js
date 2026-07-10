const express=require("express");
const router=express.Router();
const {getproducts,getproductbyid}=require("../controllers/productcontrollers");
router.get("/",getproducts);
router.get("/:id",getproductbyid);
module.exports=router;