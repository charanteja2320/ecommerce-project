const loginbtn=document.querySelector("#login");
loginbtn.addEventListener("click",async()=>{
    const email=document.querySelector(".loginemail").value;
    const password=document.querySelector(".loginpassword").value;
    const result=await fetch("http://localhost:3000/api/auth/login",{
        method:"POST",
        headers:{"Content-type":"application/json"},
        body:JSON.stringify({
            email:email,
            password:password
        })
        })
        const data=await result.json();
        if(result.ok){
            localStorage.setItem("token",data.token);
            window.location.href="index.html";
        }
        else{
            alert(data.message);
        }
})