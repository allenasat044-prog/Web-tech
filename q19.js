// Q19: Deep copy an object and modify the copy; original stays unchanged
// Sample Input: Original → a → b: 5   Modified copy → b becomes 10
// Expected Output: 5

const original = { a: { b: 5 } };
const deepCopy = JSON.parse(JSON.stringify(original));
deepCopy.a.b = 10;
console.log(original.a.b); // 5
