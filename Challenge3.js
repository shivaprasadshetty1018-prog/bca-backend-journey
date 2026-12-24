const searchinput=" CHICK ";
const updated=searchinput.trim().toLowerCase();
const meals=[{name:"cooking chickpeas",protein:20},
  {name:"soyachunks",protein:52},
   {name:"grilledchicken",protein:30},
{name:"greenmoong",protein:20}
];
const check=meals.filter((f)=>f.name.toLowerCase().includes(updated));
const names=check.map((m)=>m.name);
console.log(`Result for search ${updated} is ${names}`);
console.log(check);