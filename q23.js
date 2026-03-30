// Q23: Search for a contact in a phonebook
// Sample Input: Ravi: 1111, Sita: 2222   Search: Sita
// Expected Output: 2222

const phonebook = { Ravi: 1111, Sita: 2222 };
const search = "Sita";
console.log(phonebook[search] ?? "Not found");
