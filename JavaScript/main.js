// Hello Function :
function sayHello() {
  console.log("Hello World");
}

// Hello, name :
function greetingPeople(name) {
  console.log(`Hello, ${name}`);
}

// add 2 numbers :
function addition(num1, num2) {
  let result = num1 + num2;
  console.log(result);
}

// square number :
function sqrt(number) {
  let verify = 0;
  let racin = 0;
  loop1: for (let i = 1; i <= number; i++) {
    verify = i * i;
    if (verify === number) {
      racin = i;
      break loop1;
    }
  }
  console.log(racin);
}

//Even or Odd :
function oddOrEven(number) {
  if (number % 2 == 0) {
    console.log(`${number} is Even.`);
  } else {
    console.log(`${number} is Odd.`);
  }
}

//Minutes to Seconds :
function minToSec(minutes) {
  console.log(`${minutes} minutes contains ${minutes * 60} seconds`);
}

//Maximum of Two Numbers :
function max(num1, num2) {
  if (num1 > num2) {
    console.log(`${num1} is the Maximum`);
  } else if (num1 == num2) {
    console.log("the Given Numbers are Equal to each other");
  } else {
    console.log(`${num2} is the Maximum`);
  }
}

//Print numbers from 1 to 10 using the ++ operator.
let x = 1;
while (x <= 10) {
  console.log(x);
  x++;
}

//Print numbers from 10 to 1 using the -- operator.
for (let x = 10; x >= 1; x--) {
  console.log(x);
}

//Create a variable "marks" and assign any number. If the marks are greater than 60, then print "Pass," else print "Fail."
let marks = parseFloat(prompt("Enter your Mark : "));
if (marks >= 60) {
  console.log("PASS");
} else {
  console.log("FAIL");
}


//Take two numbers and check if both numbers are odd or not. If they are both odd, then print "Odd," otherwise print "Even."
