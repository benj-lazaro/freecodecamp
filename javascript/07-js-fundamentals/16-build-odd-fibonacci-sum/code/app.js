function sumFibs(upperLimit) {
  let sumTotal = 0;
  let a = 0;
  let b = 1;

  while (a <= upperLimit) {
    // Check if current Fibonacci number is odd
    if (a % 2 !== 0) {
      // Add to the sum total
      sumTotal += a;
    }

    // Update the Fibonacci sequence
    [a, b] = [b, a + b];
  }

  return sumTotal;
}

// Test Case
let result = sumFibs(1);
console.log(result);

result = sumFibs(1000);
console.log(result);

result = sumFibs(4);
console.log(result);

result = sumFibs(75024);
console.log(result);

result = sumFibs(75025);
console.log(result);
