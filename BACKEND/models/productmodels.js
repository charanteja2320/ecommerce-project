const db=require("../DB/db");
const getallproducts=async(limit,offset)=>{
    const [products]=await db.query("SELECT * FROM products LIMIT? OFFSET?",[limit,offset]);
    return products;
};
const getproductsbyid=async(id)=>{
    const [products]=await db.query("SELECT * FROM products WHERE pid=?",[id]);
    return products;
};
const getproductsbycateg=async(category)=>{
    const [products]=await db.query("SELECT * FROM products WHERE category=?",[category]);
    return products;
}
module.exports={getallproducts,getproductsbyid,getproductsbycateg};