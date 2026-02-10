let a = "Elzero Web School";

function dashes() {
  console.log("-".repeat(20));
}

// Question 1 --------------------------------
console.log(a.charAt(2).toUpperCase() + a.slice(3, 6));
dashes();

// Question 2 --------------------------------
console.log(a.charAt(13).toUpperCase().repeat(8));
dashes();

// Question 3 --------------------------------
console.log(a.split(" ", 1));
dashes();

// Question 4 --------------------------------
console.log(`${a.substr(0, 6)} ${a.substring(11, 17)}`);
dashes();

// Question 5 --------------------------------
console.log(
  `${a[0].toLowerCase()}${a.substring(1, a.length - 1).toUpperCase()}${a
    .charAt(a.length - 1)
    .toLowerCase()}`
);

// Testing if the Question 5 is DYNAMIQUE
let b = "Ayoub EL OUAFI";
console.log(
  `${a[0].toLowerCase()}${a.substring(1, a.length - 1).toUpperCase()}${a
    .charAt(a.length - 1)
    .toLowerCase()}`
);
