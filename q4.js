// Q4: Remove a property from an object
// Sample Input: Object → a: 10, b: 20
// Expected Output: a: 10

const obj = { a: 10, b: 20 };
delete obj.b;
console.log(`a: ${obj.a}`);
