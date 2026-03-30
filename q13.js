// Q13: Freeze an object and try to modify it
// Sample Input: Object → a: 10   Attempt to change a to 50
// Expected Output: 10

const obj = Object.freeze({ a: 10 });
obj.a = 50; // silently fails in non-strict mode
console.log(obj.a); // 10
