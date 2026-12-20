const Product=require('../models/productmodels');

const getproducts = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const offset = (page - 1) * limit;

        const category = req.query.category;
        const minPrice = req.query.minPrice;
        const maxPrice = req.query.maxPrice;
        const sortBy = req.query.sortBy || "pid";
        const order = req.query.order || "asc";
        const search = req.query.search || "";

        const results = await Product.getallproducts(
            limit, offset, category, minPrice, maxPrice,sortBy,order,search
        );

        const totalpages = Math.ceil(results.total / limit);

        res.status(200).json({
            success: true,
            data: results.products,
            pagination: {
                totalproducts: results.total,
                currentpage: page,
                limit: limit,
                totalpages: totalpages
            }
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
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