function getAverage(score) {
  let gradeSum = 0;

  for (let i = 0; i < score.length; i++) {
    gradeSum += score[i];
  }

  return gradeSum / score.length;
}

function getGrade(score) {
  if (score === 100) {
    return "A+";
  } else if (score >= 90 && score <= 99) {
    return "A";
  } else if (score >= 80 && score <= 89) {
    return "B";
  } else if (score >= 70 && score <= 79) {
    return "C";
  } else if (score >= 60 && score <= 69) {
    return "D";
  } else if (score >= 0 && score <= 59) {
    return "F";
  }
}

function hasPassingGrade(score) {
  const gradeLetter = getGrade(score);

  if (gradeLetter !== "F") {
    return true;
  } else {
    return false;
  }
}

function studentMsg(scores, score) {
  const aveScore = getAverage(scores);
  const studentGrade = getGrade(score);
  let passed = hasPassingGrade(score);

  if (passed) {
    return `Class average: ${aveScore}. Your grade: ${studentGrade}. You passed the course.`;
  } else {
    return `Class average: ${aveScore}. Your grade: ${studentGrade}. You failed the course.`;
  }
}

// Test Case
let result = getAverage([92, 88, 12, 77, 57, 100, 67, 38, 97, 89]);
console.log(result);

result = getAverage([45, 87, 98, 100, 86, 94, 67, 88, 94, 95]);
console.log(result);

result = getAverage([38, 99, 87, 100, 100, 100, 100, 100, 100, 100]);
console.log(result);

result = getAverage([10, 20, 30, 40, 55, 65, 75, 83]);
console.log(result);

result = getAverage([10, 20, 30, 40, 50, 60, 70, 97]);
console.log(result);

result = getGrade(100);
console.log(result);

result = getGrade(95);
console.log(result);

result = getGrade(85);
console.log(result);

result = getGrade(75);
console.log(result);

result = getGrade(65);
console.log(result);

result = getGrade(55);
console.log(result);

result = hasPassingGrade(100);
console.log(result);

result = hasPassingGrade(95);
console.log(result);

result = hasPassingGrade(85);
console.log(result);

result = hasPassingGrade(75);
console.log(result);

result = hasPassingGrade(65);
console.log(result);

result = hasPassingGrade(55);
console.log(result);

result = studentMsg([92, 88, 12, 77, 57, 100, 67, 38, 97, 89], 37);
console.log(result);

result = studentMsg([56, 23, 89, 42, 75, 11, 68, 34, 91, 19], 100);
console.log(result);

result = studentMsg([12, 22, 32, 42, 52, 62, 72, 92], 85);
console.log(result);

result = studentMsg([15, 25, 35, 45, 55, 60, 70, 60], 75);
console.log(result);
