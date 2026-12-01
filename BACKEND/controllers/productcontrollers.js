const Product=require('../models/productmodels');
const getproducts=async(req,res)=>{
    try{
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;
        const results=await Product.getallproducts(limit,offset);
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