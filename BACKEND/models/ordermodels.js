const db = require("../DB/db");

const checkout = async(userid)=>{
    let connection=await db.getConnection();
    await connection.beginTransaction();

    try{const [cart] = await connection.query(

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

        await connection.query(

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

    await connection.query(

    "DELETE FROM carts WHERE userid=?",

    [userid]

    );
    await connection.commit();
}
catch(error){
    await connection.rollback();
    throw error;
}
finally{
    connection.release();
}

}

module.exports={checkout};