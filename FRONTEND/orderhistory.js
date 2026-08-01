async function loadordershistory(){
    const token=localStorage.getItem("token");

    const res=await fetch("http://localhost:3000/api/orders",{
        headers:{
            Authorization:`Bearer ${token}`
        }
    });

    const orders=await res.json();

    let data="";

    orders.forEach(item=>{

        data+=`
        <div class="order">

             <div class="orderhistimg">
            <img id="imgh" src="${item.image}">
            </div>
            <div class="orderhistcont">
            <h3>${item.product_name}</h3>

            <p>₹${item.price}</p>

            <p>Quantity : ${item.quantity}</p>

            <p>${item.order_date}</p>
            </div>

        </div>
        `;
    });

    document.querySelector(".orderhistorypage").innerHTML=data;
}

loadordershistory();