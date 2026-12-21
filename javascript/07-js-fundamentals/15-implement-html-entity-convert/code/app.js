function convertHTML(inputStr) {
  let convertedStr = "";

  for (let i = 0; i < inputStr.length; i++) {
    if (inputStr[i] === "&") {
      convertedStr += "&amp;";
    } else if (inputStr[i] === "<") {
      convertedStr += "&lt;";
    } else if (inputStr[i] === ">") {
      convertedStr += "&gt;";
    } else if (inputStr[i] === '"') {
      convertedStr += "&quot;";
    } else if (inputStr[i] === "'") {
      convertedStr += "&apos;";
    } else {
      convertedStr += inputStr[i];
    }
  }

  return convertedStr;
}

// Test Case
convertHTML("Dolce & Gabbana");
convertHTML("Hamburgers < Pizza < Tacos");
convertHTML("Sixty > twelve");
convertHTML('Stuff in "quotation marks"');
convertHTML("Schindler's List");
convertHTML("<>");
convertHTML("abc");
