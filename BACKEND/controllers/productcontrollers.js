const Product=require('../models/productmodels');
const getproducts=async(req,res)=>{
    try{
        const results=await Product.getallproducts();
        res.json(results);
    }
    catch(error){
        res.status(500).json({
            message:"error occured"
        });

    };
};
const getproductbyid=async(req,res)=>{
    try{
        const results=await Product.getproductsbyid(req.params.id);
        res.json(results[0]);
    }
    catch(error){
        console.log(error);
        res.status(500).json({
            message:error.message
        });
    }
};
const getproductsbycateg=async(req,res)=>{
    try{
        const results=await Product.getproductsbycateg(req.params.category);
        res.json(results);
    }
    catch(err){
        res.status(500).json({
            message:err.message
        })
    }
}
module.exports={getproducts,getproductbyid,getproductsbycateg};