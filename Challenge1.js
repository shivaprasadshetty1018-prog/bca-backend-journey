const students=[
  {name:"shivaprasad",sgpa:8.88},
  {name:"rahul",sgpa:7.4},
  {name:"sneha",sgpa:9.1},
  {name:"kiran",sgpa:8.1}
];
const qualifiers=students.filter((stud)=>stud.sgpa>=8.5);
const qualifiersname=qualifiers.map((stud)=>stud.name);
console.log("qulaifiers are",qualifiersname);