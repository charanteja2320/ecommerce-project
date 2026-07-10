const db=require("../DB/db");
const bcrypt=require("bcrypt");
const register=async(name,email,password)=>{
    const [users]=await db.query("SELECT * FROM users WHERE email=?",[email]);
    if(users.length>0){
        return;
        
    }
    const hashedpassword=await bcrypt.hash(password,10);
    await db.query("INSERT INTO users(name,email,password)VALUES(?,?,?)",[name,email,hashedpassword]);
}
const  findbyemail=async(email)=>{
    const [users]=await db.query("SELECT * FROM users WHERE email=?",[email]);
    return users[0];

}
module.exports={register,findbyemail};