function calculate(firstNum, secondNum, operation = "+") {
  let result;
  if (typeof firstNum === "number" && typeof secondNum === "number") {
    if (operation === "+" || operation.toLowerCase() === "add") {
      result = firstNum + secondNum;
      return result;
    } else if (operation === "-" || operation.toLowerCase() === "subtract") {
      result = firstNum - secondNum;
      return result;
    } else if (
      operation === "x" ||
      operation === "*" ||
      operation.toLowerCase() === "multiply"
    ) {
      result = firstNum * secondNum;
      return result;
    }
  } else if (typeof firstNum === "number" && typeof secondNum === "undefined") {
    result = `Second Number Not Found`;
    return result;
  } else if (typeof firstNum !== "number" || typeof secondNum !== "number") {
    result = "ERROR !!! ";
    return result;
  }
}

// Needed Output
console.log(calculate(20)); // Second Number Not Found
console.log(calculate("gebuv")); // ERROR !!!
console.log(calculate(20, 30)); // 50
console.log(calculate(20, 30, "add")); // 50
console.log(calculate(20, 30, "subtract")); // -10
console.log(calculate(20, 30, "multiply")); // 600
