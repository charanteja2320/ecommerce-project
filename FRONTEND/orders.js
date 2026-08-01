
const token=requirelogin();
let orderpage=document.querySelector(".orderpage");
const loadorders=async()=>{
      const results=await fetch("http://localhost:3000/api/carts",{
         headers:{
                Authorization:`Bearer ${token}`
            }
      });
      const carts=await results.json();
      orderpage.innerHTML="";
      if(carts.length==0){
        
         orderpage.innerHTML=`<h3 class='noordersmsg'> NO ORDERS TO CHECKOUT YET</h3>
                               <a href="orderhistory.html" id="orderhistorytag">view order history </a>`;
      }
      carts.forEach(element => {
        orderpage.innerHTML+=`<div class="orderbox">
        <div class="orderimage">
        <img src="${element.image}" class=orderimg>
        </div>
        <div class="ordercontent">
        <div class="ordername">
        product name:${element.product_name}
        </div>
        <div class="orderprice"> 
        price :${element.price}
        </div>
        <div class="orderquantity"> 
        no of items :${element.quantity}
        </div>
        <div class="orderdescription">
        ${element.descr}
        </div>
        </div>
        </div>
        <hr>
        `  
      });
}
loadorders();
const orderplacebtn=document.querySelector("#orderplace");
orderplacebtn.addEventListener("click",async()=>{
   const token=localStorage.getItem("token");
    const result=await fetch("http://localhost:3000/api/orders/checkout",{
      method:"POST",
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    const data=await result.json();
   if(result.ok){
    orderplacebtn.innerText="order placed";
   }
   else{
    alert(data.message);
   }
   let deliverydate=document.querySelector("#orderdate").value;
    document.querySelector(".deliverymsg").innerText=`delivering on ${deliverydate}`

}
)
