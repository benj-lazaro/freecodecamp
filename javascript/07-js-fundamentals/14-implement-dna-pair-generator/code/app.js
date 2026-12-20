function pairElement(strInput) {
  const dnaPairs = [];

  for (let i = 0; i < strInput.length; i++) {
    if (strInput[i] === "A") {
      dnaPairs.push(["A", "T"]);
    } else if (strInput[i] === "T") {
      dnaPairs.push(["T", "A"]);
    } else if (strInput[i] === "C") {
      dnaPairs.push(["C", "G"]);
    } else if (strInput[i] === "G") {
      dnaPairs.push(["G", "C"]);
    }
  }

  return dnaPairs;
}

// Test Case
let result = pairElement("ATCGA");
console.log(result);

result = pairElement("TTGAG");
console.log(result);

result = pairElement("CTCTA");
console.log(result);
