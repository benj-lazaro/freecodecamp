function largestOfAll(array) {
  const largeNumbers = [];

  for (let subArray of array) {
    let bigNumber = subArray[0];
    console.log(bigNumber);

    for (let element of subArray) {
      if (element >= bigNumber) {
        bigNumber = element;
      }
    }
    largeNumbers.push(bigNumber);
  }

  return largeNumbers;
}

let result = largestOfAll([
  [4, 5, 1, 3],
  [13, 27, 18, 26],
  [32, 35, 37, 39],
  [1000, 1001, 857, 1],
]);

console.log(result);
