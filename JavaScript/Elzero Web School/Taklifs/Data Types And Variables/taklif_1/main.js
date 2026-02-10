// Add Variables Here
number1 = 10;
number2 = 20;
// Ouput
console.log(number1.toString() + String(number2));  // Normal Concatenate => 1020
console.log(typeof (number1 + number2).toString()); // Normal Concatenate => String
console.log(`${number1}${number2}`);                // Template Literals Way => 1020
console.log(`${typeof String(number1 + number2)}`); // Template Literals Way => String

console.log(number1 + "\n" + number1);
/*
  Normal Concatenate
  20
  10
*/

console.log(`${number1}
${number2}`);
/*
  Template Literals Way
  20
  10
*/
