let mix = [1, 2, 3, "E", 4, "l", "z", "e", "r", 5, "o"];
let word = mix
  .map((element) => (isNaN(element) === true ? element : ""))
  .reduce((acc, curr) => acc + curr);
console.log(word);
// Elzero
