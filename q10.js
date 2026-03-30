// Q10: Add a method to an object that returns a greeting
// Sample Input: Person → name: Ravi
// Expected Output: Hi Ravi

const person = {
  name: "Ravi",
  greet() {
    return `Hi ${this.name}`;
  }
};
console.log(person.greet());
