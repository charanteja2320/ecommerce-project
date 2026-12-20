const db=require("../DB/db");

const getallproducts = async (limit, offset, category, minPrice, maxPrice,sortBy,order,search) => {
    let query = "SELECT * FROM products";
    let countquery = "SELECT COUNT(*) AS total FROM products";

    let conditions = [];
    let params = [];
    let countparams = [];
    if (search) {
    conditions.push("product_name LIKE ?");
    params.push(`%${search}%`);
    countparams.push(`%${search}%`);
    }

    if (category) {
        conditions.push("category = ?");
        params.push(category);
        countparams.push(category);
    }

    if (minPrice !== undefined && minPrice !== "") {
        conditions.push("price >= ?");
        params.push(minPrice);
        countparams.push(minPrice);
    }

    if (maxPrice !== undefined && maxPrice !== "") {
        conditions.push("price <= ?");
        params.push(maxPrice);
        countparams.push(maxPrice);
    }

    if (conditions.length > 0) {
        const whereClause = " WHERE " + conditions.join(" AND ");
        query += whereClause;
        countquery += whereClause;
    }
    const allowedSortColumns = ["price", "rating", "product_name"];

  const sortColumn = allowedSortColumns.includes(sortBy)
    ? sortBy
    : "pid";

const sortOrder = order === "desc" ? "DESC" : "ASC";

query += ` ORDER BY ${sortColumn} ${sortOrder}`;

    query += " LIMIT ? OFFSET ?";
    params.push(limit, offset);

    const [products] = await db.query(query, params);
    const [count] = await db.query(countquery, countparams);

    return {
        products,
        total: count[0].total
    };
};

const getproductsbyid=async(id)=>{
    const [products]=await db.query("SELECT * FROM products WHERE pid=?",[id]);
    return products;
};
const getproductsbycateg=async(category)=>{
    const [products] = await db.query(
        "SELECT * FROM products WHERE category = ?",
        [category]
    );

    return products;

}
module.exports={getallproducts,getproductsbyid,getproductsbycateg};