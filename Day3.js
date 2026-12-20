const calcproteinintake=(grams)=>(grams/100)*52;
for(let day=1;day<=3;day++)
{
  let intake=day*50;
  let protein=calcproteinintake(intake);
  console.log("Day",day,"intake",intake,"protein",protein);
}