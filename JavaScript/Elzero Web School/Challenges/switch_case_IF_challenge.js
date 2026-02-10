let job = "Managers";
let salary = 0;

switch (job) {
  case "Manager":
    salary = 8000;
    console.log(`The salary of "Managers" is : ${salary} $`);
    break;

  case "IT":
  case "Support":
    salary = 6000;
    console.log(`The salary of "IT" and "Support" staff is : ${salary} $`);
    break;

  case "Developper":
  case "Designer":
    salary = 7000;
    console.log(`The Salary of "Developpers" and "Designers" is : ${salary}`);

  default:
    console.log("the Base salary of anyone is 5000 $");
}

// -----------------------------------------------------------------------------------------

let holidays = 0;
let money = 0;

if (holidays === 0) {
  money = 5000;
} else if (holidays === 1 || holidays === 2) {
  money = 4000;
} else if (holidays === 3) {
  money = 3000;
} else if (holidays === 4 || holidays === 5) {
  money = 2000;
} else {
  money = 1000;
}

console.log (`My money : ${money}`)