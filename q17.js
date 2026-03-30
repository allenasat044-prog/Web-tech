// Q17: Convert an object into a query string
// Sample Input: city: Delhi, pincode: 110001
// Expected Output: city=Delhi&pincode=110001

const obj = { city: "Delhi", pincode: 110001 };
const query = Object.entries(obj)
  .map(([k, v]) => `${k}=${v}`)
  .join("&");
console.log(query);
