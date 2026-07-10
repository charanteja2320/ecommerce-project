const db=require("../DB/db");
const getcarts=async(userid)=>{
    const [rows]=await db.query("SELECT C.pid,P.product_name,P.product_brand,P.price,P.image,C.quantity,P.descr FROM carts C JOIN products P ON C.pid=P.pid WHERE C.userid=?",[userid]);
     return rows;

}
const addtocart=async(id,userid)=>{
    const [rows]=await db.query("SELECT * FROM carts WHERE pid=? AND userid=?",[id,userid]);
    if(rows.length>0){
        await db.query("UPDATE carts SET quantity=quantity+1 WHERE pid=? AND userid=?",[id,userid]);
    }
    else{
        await db.query("INSERT INTO carts(userid,pid,quantity) VALUES(?,?,1)",[userid,id]);
    }
}
const increasequantity=async(id,userid)=>{
    await db.query("UPDATE carts SET quantity=quantity+1 WHERE pid=? AND userid=?",[id,userid]);
}
const decreasequantity=async(id,userid)=>{
    const [rows]=await db.query("SELECT quantity FROM carts WHERE pid=? AND userid=?",[id,userid]);
    if(rows.length==0){
        return;
    }
    if(rows[0].quantity==1){
        await db.query("DELETE FROM carts WHERE pid=? AND userid=?",[id,userid]);

    }
    else{
        await db.query("UPDATE carts SET quantity=quantity-1 WHERE pid=? AND userid=?",[id,userid]);
    }
}
 module.exports={getcarts,addtocart,increasequantity,decreasequantity};