const authmodel=require("../models/authmodels");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const register=async(req,res,next)=>{
        const {name,email,password}=req.body;
        await authmodel.register(name,email,password);
        res.status(201).json({
            message:"user created"
        })
    }
const login=async(req,res,next)=>{
    try{
        const {email,password}=req.body;
        const user=await authmodel.findbyemail(email);
        if(!user){
            return res.status(400).json({
                message:"invalid email"
            })
        }
        const correctpassword=await bcrypt.compare(password,user.password);
        if(!correctpassword){
            return res.status(401).json({
                message:"invalid password"
            })
        }
        const token=jwt.sign({
            id:user.id,
            email:user.email,
            role:user.role
        },process.env.JWT_SECRET,{
            expiresIn:"365d"
                });
        res.json({
            message:"login successful",
        token })
       }
       catch(err){
        next(err);
       }
}
module.exports={register,login};