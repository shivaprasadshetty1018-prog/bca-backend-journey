const express=require("express");
const app=express();
const port=3000;
app.use(express.json());
const meals=[
    {id:1,name:"soyachunk",price:50},
    {id:2,name:"egg",price:7}
  ];
app.get("/meals",(req,res)=>{
  const search=req.query.search;
  if(search)
  {const filtered=meals.filter((f)=>f.name.toLowerCase().includes(search.toLowerCase()));
  return res.json(filtered);}
  res.json(meals);
});
app.get("/meals/:id",(req,res)=>{
  const mealid=Number(req.params.id);
  const meal=meals.find((m)=>m.id===mealid);
  if(!meal)
  {return res.json("meal not found")};
  res.json(meal);
})
app.post("/meals",(req,res)=>{
  const {name,price}=req.body;
  const newmeal={id:meals.length+1,name,price};
  meals.push(newmeal);
  res.status(201).json(newmeal);
})
app.listen(port,()=>{console.log("server running")});