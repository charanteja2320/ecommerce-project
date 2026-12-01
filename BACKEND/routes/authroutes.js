const authcontroller=require("../controllers/authcontrollers");
const validation=require("../midddleware/validation");
const asynchandler=require("../midddleware/asynchandler")
const express=require("express");
const router=express.Router();
router.post("/register",validation.registervalidation,asynchandler(authcontroller.register));
router.post("/login",authcontroller.login);
module.exports=router;