const express=require("express");
const app=express();
const port=3000;
app.get("/meals",(req,res)=>{
  const meals=[
    {id:1,name:"soyachunk",price:50},
    {id:2,name:"egg",price:7}
  ];
  res.json(meals);
});
app.listen(port,()=>{console.log("server running")});