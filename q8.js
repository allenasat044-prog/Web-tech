// Q8: Extract all keys and all values from an object
// Sample Input: Object → a: 5, b: 10
// Expected Output: Keys → a, b   Values → 5, 10

const obj = { a: 5, b: 10 };
console.log("Keys →", Object.keys(obj).join(", "));
console.log("Values →", Object.values(obj).join(", "));
