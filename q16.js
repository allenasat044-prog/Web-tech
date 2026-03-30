// Q16: Group a list of people by their age
// Sample Input: A: age 20, B: age 21, C: age 20
// Expected Output: 20 → A, C   21 → B

const people = [
  { name: "A", age: 20 },
  { name: "B", age: 21 },
  { name: "C", age: 20 }
];
const grouped = {};
for (let p of people) {
  if (!grouped[p.age]) grouped[p.age] = [];
  grouped[p.age].push(p.name);
}
for (let age in grouped) {
  console.log(`${age} → ${grouped[age].join(", ")}`);
}
