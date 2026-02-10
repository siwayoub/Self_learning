let myString = "EElllzzzzzzzeroo";
let word = myString
  .split("")
  .filter((ele, index, array) => ele !== array[index + 1])
  .reduce((acc, curr) => acc.concat(curr));

console.log(word); // Elzero

