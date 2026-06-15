const express=require("express");

const cors=require("cors");

const contactRoute=require("./routes/contactRoute");

const app=express();

app.use(cors());

app.use(express.json());

app.use("/api",contactRoute);

app.listen(5000,()=>{

console.log("Server running on port 5000");

});