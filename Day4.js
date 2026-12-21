const meals=[
  { name:"soyachunk",protein:20},
  {name:"milk",protein:10},
  {name:"chickpeas",protein:5}
];
const highprotein=meals.filter((meal)=>meal.protein>5);
const foodname=highprotein.map((meal)=>meal.name);
console.log("highprotein source are",foodname);