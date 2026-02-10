let arrOne = ["C", "D", "X"];
let arrTwo = ["A", "B", "Z"];
let finalArr = [];

// Write One Single Line Of Code
finalArr = (Array(arrTwo.reverse()[finalArr.length]).concat(arrOne.reverse()).concat(arrTwo.reverse().slice(arrTwo.reverse().indexOf("B"))))
console.log(finalArr); // ["Z", "X", "D", "C", "B", "A"]