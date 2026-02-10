let myArray = ["E", "l", "z", ["e", "r"], "o"];
let word = myArray.reduce((acc, curr) =>
  typeof curr !== "object"
    ? acc.concat(curr)
    : acc.concat(curr.reduce((acc, curr) => acc.concat(curr))),
);
console.log(word); // Elzero

