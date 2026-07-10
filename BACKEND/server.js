require("dotenv").config();
const app = require("./app.js");
const db=require("./DB/db.js");
console.log(process.env.AI_API_KEY); 
app.listen(3000, () => {
    console.log("Server running");
});