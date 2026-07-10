
const registerbtn=document.querySelector("#register");
registerbtn.addEventListener("click",async()=>{
    const username=document.querySelector(".username").value;
    const email=document.querySelector(".email").value;
    const password=document.querySelector(".password").value;
    const response=await fetch("http://localhost:3000/api/auth/register",{
        method:"POST",
        headers:{
            "Content-type":"application/json"
        },
        body:JSON.stringify({name:username,
            email:email,
            password:password})
    }
    )
       const data=await response.json();
        if(response.ok){
        alert(data.message);
        window.location.href="login.html";
        }
        else{
            alert(data.message);
        }
    }
)
