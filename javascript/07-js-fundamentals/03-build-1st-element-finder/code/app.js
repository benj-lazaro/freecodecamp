function findElement(array, func) {
  let result;

  for (let i = 0; i < array.length; i++) {
    if (func(array[i])) {
      result = array[i];
      return result;
    }
  }

  return result;
}

// Test Case
console.log(
  findElement([1, 3, 5, 8, 9, 10], function (num) {
    return num % 2 === 0;
  }),
);

console.log(
  findElement([1, 3, 5, 9], function (num) {
    return num % 2 === 0;
  }),
);

console.log(
  findElement([1, 2, 3, 4], function (num) {
    return num > 2;
  }),
);

console.log(
  findElement(["hello", "world", "javascript"], function (str) {
    return str.length > 5;
  }),
);
