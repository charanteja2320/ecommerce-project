require("dotenv").config();
const app = require("./app.js");
const db=require("./DB/db.js");
console.log(__dirname); 
app.listen(3000, () => {
    console.log("Server running");
});