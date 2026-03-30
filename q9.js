// Q9: Merge two objects (second object wins on conflicts)
// Sample Input: Object1 → x: 1, y: 2   Object2 → y: 5, z: 10
// Expected Output: x: 1, y: 5, z: 10

const obj1 = { x: 1, y: 2 };
const obj2 = { y: 5, z: 10 };
const merged = { ...obj1, ...obj2 };
for (let key in merged) {
  console.log(`${key}: ${merged[key]}`);
}
