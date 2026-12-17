function uniteUnique() {
  const unitedNumbers = [];

  for (let i = 0; i < arguments.length; i++) {
    for (let j = 0; j < arguments[i].length; j++) {
      unitedNumbers.push(arguments[i][j]);
    }
  }

  const uniqueNumbers = unitedNumbers.filter(
    (value, index) => unitedNumbers.indexOf(value) === index,
  );

  return uniqueNumbers;
}

// Test Case
let result = uniteUnique([1, 3, 2], [5, 2, 1, 4], [2, 1]);
console.log(result);

result = uniteUnique([1, 2, 3], [5, 2, 1]);
console.log(result);

result = uniteUnique([1, 2, 3], [5, 2, 1, 4], [2, 1], [6, 7, 8]);
console.log(result);

result = uniteUnique([1, 3, 2], [5, 4], [5, 6]);
console.log(result);

result = uniteUnique([1, 3, 2, 3], [5, 2, 1, 4], [2, 1]);
console.log(result);
