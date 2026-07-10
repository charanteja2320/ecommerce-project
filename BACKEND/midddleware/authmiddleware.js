const jwt=require("jsonwebtoken");
const verifytoken=(req,res,next)=>{
    const authheader=req.headers.authorization;
    console.log(authheader);
    if(!authheader){
        return res.status(401).json({
            message:"token missing"
        })
    }
    const token=authheader.split(" ")[1];
    console.log(token);
    try{
       const decoded= jwt.verify(token,process.env.JWT_SECRET);
       console.log(decoded);
       req.user=decoded;
       next();
    }
    catch(err){
         console.log(err);
        res.status(401).json({
            message:"invalid token"
        });
        
    }
    
}
   module.exports=verifytoken;