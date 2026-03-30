// Q15: Remove properties with duplicate values, keep first occurrence
// Sample Input: Object → a: 1, b: 2, c: 1, d: 3
// Expected Output: a: 1, b: 2, d: 3

const obj = { a: 1, b: 2, c: 1, d: 3 };
const seen = new Set();
const result = {};
for (let key in obj) {
  if (!seen.has(obj[key])) {
    seen.add(obj[key]);
    result[key] = obj[key];
  }
}
for (let key in result) {
  console.log(`${key}: ${result[key]}`);
}
