// Q20: Memoize a function — return cached result on second call
// Sample Input: add(1,2) called twice
// Expected Output: 3 (calculated)   3 (cached)

function memoize(fn) {
  const cache = {};
  return function (...args) {
    const key = JSON.stringify(args);
    if (key in cache) {
      console.log(cache[key] + " (cached)");
      return;
    }
    cache[key] = fn(...args);
    console.log(cache[key] + " (calculated)");
  };
}

const add = memoize((a, b) => a + b);
add(1, 2); // 3 (calculated)
add(1, 2); // 3 (cached)
