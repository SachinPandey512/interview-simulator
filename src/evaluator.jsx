export function evaluate(userCode, question) {
  try {
  
    const fn = new Function(
      `${userCode}; return twoSum(${JSON.stringify(
        question.testInput[0]
      )}, ${question.testInput[1]});`
    );

    const result = fn();
    return JSON.stringify(result) === JSON.stringify(question.expectedOutput);
  } catch {
    return false;
  }
}
