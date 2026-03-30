// Q22: Find the student with the highest marks
// Sample Input: A: 70, B: 90, C: 85
// Expected Output: B: 90

const marks = { A: 70, B: 90, C: 85 };
const top = Object.entries(marks).reduce((a, b) => b[1] > a[1] ? b : a);
console.log(`${top[0]}: ${top[1]}`);
