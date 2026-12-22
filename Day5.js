const cart=[
  {name:"soyachunk",price:30},
  {name:"biscuit",price:50},
  {name:"icecream",price:20}
];
const soya=cart.find((prod)=>prod.name==="soyachunk");
const {name,price}=soya;
console.log("item:",name," and price:",price);
const total=cart.reduce((tot,prod)=>tot+prod.price,0);
console.log("total is:",total);