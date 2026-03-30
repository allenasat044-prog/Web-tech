// Q18: Flatten a nested object using dot notation
// Sample Input: a → b → c: 2
// Expected Output: a.b.c: 2

function flatten(obj, prefix = "", result = {}) {
  for (let key in obj) {
    const newKey = prefix ? `${prefix}.${key}` : key;
    if (typeof obj[key] === "object" && obj[key] !== null) {
      flatten(obj[key], newKey, result);
    } else {
      result[newKey] = obj[key];
    }
  }
  return result;
}

const flat = flatten({ a: { b: { c: 2 } } });
for (let k in flat) {
  console.log(`${k}: ${flat[k]}`);
}
