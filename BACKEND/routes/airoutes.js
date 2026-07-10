console.log("loaded");
const express=require("express");
const router=express.Router();
const ai=require("../controllers/aicontrollers");
console.log(ai);
router.post("/chat",ai.chat);
module.exports=router;