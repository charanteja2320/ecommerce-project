
const params=new URLSearchParams(window.location.search);
const id=params.get("id");
let cartbtn=document.querySelector("#addtocart");
const productbyid=async(id)=>{
  const result=await fetch(`http://localhost:3000/api/products/${id}`);
  const pr=await result.json();
  if(id){
document.querySelector("#pimage").src=`${pr.image}`;
document.querySelector("#pname").innerText="name  :" + pr.product_name;
document.querySelector("#pbrandname").innerText="brand :" + pr.product_brand;
document.querySelector("#pprice").innerText="price :" +pr.price;
document.querySelector("#pdesc").innerText=pr.descr;
let aboutlist=document.querySelector("#pabout");
cartbtn.addEventListener("click",async()=>{
    const token=localStorage.getItem("token");
    await fetch(`http://localhost:3000/api/carts/${id}`,{
      method:"POST",
      headers:{
        Authorization:`Bearer ${token}`
      }
    });
    cart();
  })
}
}
productbyid(id);
  function display(p){
    let container=document.querySelector(".searchproducts");
    container.innerHTML="";
    p.forEach(pr=>{
      container.innerHTML+=`<div class="box">
        <div class="searchimage" style="background-image: url('${pr.image}')"></div>
            <div class="buttons">
            <button onclick="addtocart(${pr.pid})">🛒 Add To Cart</button>
                <a href="product.html?id=${pr.pid}">
            <button> shop now</button>
                 </a>
            </div>
        </div>  `
    })
  }

  let searchinput=document.querySelector(".searchinput");
  searchinput.addEventListener("input",async()=>{
     let searchvalue=searchinput.value.toLowerCase();
     if(searchvalue===""){
      document.querySelector(".searchproducts").innerHTML="";
      return;
     }
     const result=await fetch("http://localhost:3000/api/products?page=1&limit=10");
     const data=await result.json();
     const products=data.data;
     const p=products;
    let filterporducts=p.filter(p=>p.product_name.toLowerCase().includes(searchvalue));
    display(filterporducts);

  });
  function cart(){
    window.location.href="cart.html";
  }



