function titleCase(str) {
  const strCopy = str.toLowerCase().split(" ");
  const newStr = [];

  for (let i = 0; i < strCopy.length; i++) {
    let strSample = strCopy[i][0].toUpperCase();

    for (let j = 1; j < strCopy[i].length; j++) {
      strSample += strCopy[i][j];
    }

    newStr.push(strSample);
  }

  return newStr.join(" ");
}

// Test Case
let result = titleCase("I'm a little tea pot");
console.log(result);

result = titleCase("sHoRt AnD sToUt");
console.log(result);

result = titleCase("HERE IS MY HANDLE HERE IS MY SPOUT");
console.log(result);
