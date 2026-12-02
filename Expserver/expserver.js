const express = require("express");

const app = express();

const PORT = 3100;

app.get("/", (req,res)=>{
    res.send("hello world! this is a express.js server built on the node.js");
})

app.listen(PORT, ()=>{
    console.log("port 3100 is listened....");
    
});