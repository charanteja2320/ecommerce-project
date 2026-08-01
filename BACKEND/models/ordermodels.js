const db = require("../DB/db");

const checkout = async(userid)=>{

    const [cart] = await db.query(

    `SELECT

    C.pid,

    C.quantity,

    P.price

    FROM carts C

    JOIN products P

    ON C.pid=P.pid

    WHERE C.userid=?`,

    [userid]

    );

    for(const item of cart){

        const totalPrice =

        item.quantity * item.price;

        await db.query(

        `INSERT INTO orders(

        userid,

        pid,

        quantity,

        total_price

        )

        VALUES(?,?,?,?)`,

        [

        userid,

        item.pid,

        item.quantity,

        totalPrice

        ]

        );

    }

    await db.query(

    "DELETE FROM carts WHERE userid=?",

    [userid]

    );

}
async function getorders(id){
    const [rows]=await db.query(
    `SELECT p.*,o.quantity,o.order_date
     FROM orders o
     JOIN products p
     ON o.pid=p.pid
     WHERE o.userid=?
     ORDER BY o.order_date DESC`,[id]
    );

    return rows;
}


module.exports={checkout,getorders};