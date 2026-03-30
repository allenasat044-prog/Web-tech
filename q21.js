// Q21: Calculate total price from a shopping cart
// Sample Input: Pen: 10, Bag: 200
// Expected Output: 210

const cart = { Pen: 10, Bag: 200 };
const total = Object.values(cart).reduce((sum, v) => sum + v, 0);
console.log(total);
