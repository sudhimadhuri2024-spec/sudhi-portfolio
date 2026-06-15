const express=require("express");

const router=express.Router();

const db=require("../db");

router.post("/contact",(req,res)=>{

const{name,email,message}=req.body;

const sql=
"INSERT INTO contact_messages(name,email,message) VALUES(?,?,?)";

db.query(
sql,
[name,email,message],
(err,result)=>{

if(err){

return res.status(500).json(err);

}

res.status(200).json({

message:"Message saved successfully"

});

}

);

});

router.get("/messages",(req,res)=>{

db.query(

"SELECT * FROM contact_messages",

(err,result)=>{

if(err){

return res.status(500).json(err);

}

res.json(result);

}

)

})

module.exports=router;