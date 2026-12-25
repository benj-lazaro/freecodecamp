function isPalindrome(word) {
  const reverse = [...word].reverse().join("");

  if (word.toLowerCase() === reverse.toLowerCase()) {
    return true;
  } else {
    return false;
  }
}

function findPalindromeBreaks(words) {
  const notPalindromes = [];

  if (words.length === 0) {
    return [];
  }

  for (let i = 0; i < words.length; i++) {
    if (!isPalindrome(words[i])) {
      notPalindromes.push(i);
    }
  }

  return notPalindromes;
}

function findRepeatedPhrases(words, phraseLength) {
  let phrase = [];
  let result = [];

  for (let i = 0; i < words.length - phraseLength + 1; i++) {
    let phra = words.slice(i, i + phraseLength);
    phrase.push(phra.join(""));

    for (let j = 0; j < phrase.length; j++) {
      if (phrase[i] === phrase[j] && i !== j) {
        result.push(j);
        result.push(i);
      }
    }
  }
  return result;
}

function analyzeTexts(texts, phraseLength) {
  let objArr = [];

  for (const words of texts) {
    let repPhr = findRepeatedPhrases(words, phraseLength);
    let palBrek = findPalindromeBreaks(words);

    let obj = {
      repeatedPhrases: repPhr,
      palindromeBreaks: palBrek,
    };

    objArr.push(obj);
  }

  return objArr;
}

// Test Case
console.log(analyzeTexts([["racecar", "hello", "level", "hello"]], 1));
