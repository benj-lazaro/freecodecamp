function generatePassword(maxCharacters) {
  const charString =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

  const charGenerated = [];

  for (let i = 0; i < maxCharacters; i++) {
    const randomIndex = Math.floor(Math.random() * charString.length);
    charGenerated.push(charString[randomIndex]);
  }

  return charGenerated.join("");
}

const password = generatePassword(5);
console.log(`Generated password: ${password}`);
