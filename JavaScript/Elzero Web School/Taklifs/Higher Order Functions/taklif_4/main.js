let numsAndStrings = [1, 10, -10, -20, 5, "A", 3, "B", "C"];
let reversed = numsAndStrings
  .filter((ele) => isNaN(ele) === false)
  .map((ele) => -ele);

console.log(reversed); // [-1, -10, 10, 20, -5, -3]
