let arr1 = ["A", "C", "X"];
let arr2 = ["D", "E", "F", "Y"];
let allArrs = [];

// Your Code Here
let letter_1 = arr2.join("").charAt(arr1.length) //y
let letter_2 = arr1.pop() //x
let letter_3 = arr2[arr1.length] //f
allArrs = (letter_3 + letter_2 + letter_1).toLowerCase()

console.log(letter_3)
console.log(allArrs); // fxy