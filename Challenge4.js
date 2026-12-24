const orders = [
  { item: "Dosa", price: 60, delivered: true },
  { item: "Soya Pack", price: 50, delivered: false },
  { item: "Milk", price: 30, delivered: true },
  { item: "Chickpeas", price: 40, delivered: true }
];

// Step 1: Filter only orders where delivered === true
// (Write 1 line here) we can use includes method also right?
const order=orders.filter((f)=>f.delivered===true);
// Step 2: Use .reduce() on those delivered orders to get the total price
// (Write 1 line here)
const total=order.reduce((sum,s)=>sum+s.price,0);
// Step 3: Print "Total delivered earnings: ₹..." using backticks
// (Write 1 line here)
console.log(`total delivered earnings: ${total}`);