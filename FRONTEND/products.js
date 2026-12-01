const studentbtn=document.querySelector("#student");
const electronicbtn=document.querySelector("#electronics");
const page=document.querySelector(".allproductspage");
studentbtn.addEventListener("click",async()=>{
  const result=await fetch("http://localhost:3000/api/products/category/student");
  const data=await result.json();
  console.log(data);
  page.innerHTML="";
  data.forEach((pr)=>{
    page.innerHTML+=`<div class="pcard">
                     <div class="catimg">
                    <img src="${pr.image}" id="c" alt="${pr.product_name}">
                    console.log(${pr.image})
                    </div>
                    <div class="content">
                    <h3>${pr.product_name}</h3>
                    <h1>${pr.price}$</h1>
                    <h4>${pr.descr}</h1>
                    <h4>${pr.about}</h1>
                    <a href="product.html?id=${pr.pid}">
                    <button> shopnow </button>
                    </a>
                    </div>
                </div>
            `;
  })

})
electronicbtn.addEventListener("click",async()=>{
  const result=await fetch("http://localhost:3000/api/products/category/electronics");
  const data=await result.json();
  console.log(data);
  page.innerHTML="";
  data.forEach((pr)=>{
    page.innerHTML+=`<div class="pcard">
                     <div class="catimg">
                    <img src="${pr.image}" id="c" alt="${pr.product_name}">
                    console.log(${pr.image})
                    </div>
                    <div class="content">
                    <h3>${pr.product_name}</h3>
                    <h1>${pr.price}$</h1>
                    <h4>${pr.descr}</h1>
                    <h4>${pr.about}</h1>
                    <a href="product.html?id=${pr.pid}">
                    <button> shopnow </button>
                    </a>
                    </div>
                </div>
            `;
  })

})