const meals=[
  {name:"Dosa",protein:10},
  {name:"Soyachunks",protein:26},
  {name:"Milk",protein:16},
  {name:"Greenmoong",protein:12},  
];
const milk=meals.find((m)=>m.name==="Milk");
const {name,protein}=milk;
console.log("item:",name,"and protein=",protein);
const total=meals.reduce((tot,t)=>tot+t.protein,0);
console.log("total:",total);