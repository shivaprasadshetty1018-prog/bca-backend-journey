const itemprice=150;
const qty=2;
let totalprice=itemprice*qty;
let deliveryfee=totalprice>=250?0:50;
let finalprice=totalprice+deliveryfee;
if(deliveryfee===0)
{
  console.log("No deliveryfee");
}
else
{
  console.log("deliveryfee is",deliveryfee);
}
console.log("Your item price is",finalprice);