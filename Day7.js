const getuser=async ()=>{try{
  const data=await fetch("https://jsonplaceholder.typicode.com/users/1");
  const object=await data.json();
  console.log(`name: ${object.name} and address: ${object.address.city}`);
}catch(error)
{
console.log("fetching not possible",error.message);
}
}
getuser();
                        