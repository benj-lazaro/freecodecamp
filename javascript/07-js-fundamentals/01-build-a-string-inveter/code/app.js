function reverseString(str) {
  const strLength = str.length;
  let reverseStr = [];

  for (let i = strLength - 1; i >= 0; i--) {
    reverseStr.push(str[i]);
  }

  return reverseStr.join("");
}

let result = reverseString("hello");
console.log(result);
