function frankenSplice(arrayOne, arrayTwo, index) {
  // Copies the elements of arrayTwo
  const newArray = [...arrayTwo];

  // Splices the elements of arrayOne into the copy of arrayTwo at the given index
  newArray.splice(index, 0, ...arrayOne);

  return newArray;
}

// Test Case
let result = frankenSplice([1, 2, 3], [4, 5], 1);
console.log(result);

result = frankenSplice([1, 2], ["a", "b"], 1);
console.log(result);
