function dropElements(arr, func) {
  const remnants = [];
  let pushFlag = false;

  for (let i = 0; i < arr.length; i++) {
    if (func(arr[i])) {
      pushFlag = true;
    }

    if (pushFlag) {
      remnants.push(arr[i]);
    }
  }

  return remnants;
}

// Test Case

let result = dropElements([1, 2, 3, 4], function (n) {
  return n >= 3;
});
console.log(result);

result = dropElements([0, 1, 0, 1], function (n) {
  return n === 1;
});
console.log(result);

result = dropElements([1, 2, 3], function (n) {
  return n > 0;
});
console.log(result);

result = dropElements([1, 2, 3, 4], function (n) {
  return n > 5;
});
console.log(result);

result = dropElements([1, 2, 3, 7, 4], function (n) {
  return n > 3;
});
console.log(result);

result = dropElements([1, 2, 3, 9, 2], function (n) {
  return n > 2;
});
console.log(result);
