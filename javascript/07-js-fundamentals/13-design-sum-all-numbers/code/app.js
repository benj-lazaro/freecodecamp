function sumAll(numberArray) {
  const smallNumber =
    numberArray[0] < numberArray[1] ? numberArray[0] : numberArray[1];

  const largeNumber =
    numberArray[0] > numberArray[1] ? numberArray[0] : numberArray[1];

  let sumAll = 0;

  for (let i = smallNumber; i <= largeNumber; i++) {
    sumAll += i;
  }

  return sumAll;
}

// Test Case
let result = sumAll([4, 1]);
console.log(result);

result = sumAll([1, 4]);
console.log(result);

result = sumAll([5, 10]);
console.log(result);

result = sumAll([10, 5]);
console.log(result);
