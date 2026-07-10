const db=require("../DB/db");
const getallproducts=async()=>{
    const [products]=await db.query("SELECT * FROM products");
    return products;
};
const getproductsbyid=async(id)=>{
    const [products]=await db.query("SELECT * FROM products WHERE pid=?",[id]);
    return products;
};
module.exports={getallproducts,getproductsbyid};