// Q12: Assign object to another variable and modify it (reference behavior)
// Sample Input: Original: a = 1   Modified: a becomes 99
// Expected Output: 99  99

const original = { a: 1 };
const copy = original; // same reference
copy.a = 99;
console.log(original.a); // 99
console.log(copy.a);     // 99
