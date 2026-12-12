function bouncer(arr) {
  const newArray = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i]) {
      newArray.push(arr[i]);
    }
  }

  return newArray;
}

// Test Case
let result = bouncer([7, "ate", "", false, 9]);
console.log(result);

result = bouncer(["a", "b", "c"]);
console.log(result);

result = bouncer([false, null, 0, NaN, undefined, ""]);
console.log(result);

result = bouncer([null, NaN, 1, 2, undefined]);
console.log(result);

result = bouncer([]);
console.log(result);
