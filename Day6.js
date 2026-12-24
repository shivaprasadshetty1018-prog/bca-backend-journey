const item=" Soya ";
const updated=item.trim().toLowerCase();
const food=["dosa","vada"];
const allfood=[...food,"soya chunk"];
const match=allfood.find((f)=>f.includes(updated));
console.log(`updated list:${allfood} and search for ${updated} result is ${match}`);
