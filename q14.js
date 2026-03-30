// Q14: Compare two objects with same values (compared by reference)
// Sample Input: Object1 → x: 1   Object2 → x: 1
// Expected Output: false

const obj1 = { x: 1 };
const obj2 = { x: 1 };
console.log(obj1 === obj2); // false — different references
