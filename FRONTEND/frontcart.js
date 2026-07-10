const token=requirelogin();
let cartitems=document.querySelector("#cart-items");
 let totalitems=document.querySelector("#total-items");
   const loadcarts=async()=>{
        const token=localStorage.getItem("token");
        const results=await fetch("http://localhost:3000/api/carts",{
            headers:{
                Authorization:`Bearer ${token}`
            }
        });
        const carts=await results.json();
        console.log(carts);
        cartitems.innerHTML="";
        let total=0;
        let totalprice=0;
         carts.forEach(element => {
            total+=element.quantity;
            totalprice+=(element.quantity)*element.price;

              cartitems.innerHTML+=`<div class="cartcontent">
              <div>
              <img class="cartimg" src="${element.image}" >
              </div>
              <div>
              <p class="cartname"> NAME:${element.product_name} </p>
              <p class="cartprice"> ${element.price}$ </p>
              <p class="cartquant"> quantity :${element.quantity}</p>
              <div class="cartbtns">
              <button id="cartbtn" onclick="increase(${element.pid})"> + </button>
              <button id="cartbtn" onclick="decrease(${element.pid})"> - </button>
              <p> ${element.descr}</p>
              </div>
              </div>
              </div>`
        
    });
        totalitems.innerText=total;
        document.querySelector("#total-price").innerText=totalprice;
   }
   loadcarts();
   async function increase(id){
    await fetch(`http://localhost:3000/api/carts/increase/${id}`,{
        method:"PUT",
         headers:{
                Authorization:`Bearer ${token}`
            }
    })
    await loadcarts();   
   }
   async function decrease(id){
    await fetch(`http://localhost:3000/api/carts/decrease/${id}`,{
        method:"PUT",
         headers:{
                Authorization:`Bearer ${token}`
            }
    })
    await loadcarts();
    
}
let checkoutbtn=document.querySelector("#checkout-btn");
checkoutbtn.addEventListener("click", () => {
    window.location.href = "orders.html";
});

