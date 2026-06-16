const express = require("express");
const cors = require("cors");
require("dotenv").config();


const authRoutes =
require("./routes/authRoutes");

const userRoutes =
require("./routes/userRoutes"); 

const app = express();


app.use(cors());

app.use(express.json());



// routes

app.use(
    "/api/auth",
    authRoutes
);
app.use(
"/api/users",
userRoutes
);



app.get("/",(req,res)=>{

res.send("RBAC Backend Running");

});



const PORT =
process.env.PORT || 5000;



app.listen(PORT,()=>{

console.log(
`Server running on port ${PORT}`
);

});