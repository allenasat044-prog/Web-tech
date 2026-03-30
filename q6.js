// Q6: Print all keys and values from an object
// Sample Input: Object → name: Ram, age: 25
// Expected Output: name Ram  age 25

const obj = { name: "Ram", age: 25 };
for (let key in obj) {
  console.log(key, obj[key]);
}
