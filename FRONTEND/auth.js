
 const requirelogin=()=>{
   let token=localStorage.getItem("token");
   if(!token){
    window.location.href="signup.html";
    return null;
   }
   else{
    return token;
   }
}