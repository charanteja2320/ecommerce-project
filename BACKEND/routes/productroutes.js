const express=require("express");
const router=express.Router();
const {getproducts,getproductbyid,getproductsbycateg}=require("../controllers/productcontrollers");
router.get("/",getproducts);
router.get("/category/:category",getproductsbycateg);
router.get("/:id",getproductbyid);
module.exports=router;