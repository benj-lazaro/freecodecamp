function pyramid(char, rows, upsideDown) {
  let output = "\n";

  for (let i = 0; i < rows; i++) {
    const level = upsideDown ? rows - 1 - i : i;
    const spaces = " ".repeat(rows - level - 1);
    const symbols = char.repeat(2 * level + 1);
    output += spaces + symbols + "\n";
  }

  return output;
}

// Test Case
let result = pyramid("o", 4, false);
console.log(result);
