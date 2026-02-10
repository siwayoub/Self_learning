let a = 70;
let value = a<10 ? "less than 10" 
                : a >= 10 && a <= 40 
                ? "between 10 and 40"
                : a > 40 && a <= 60
                ? "More than 40"
                : "unknown"
                ;
console.log(`the value of A is ${value}`)


function dashes() {
  console.log(('*').repeat(10))
}

let str = "Elzero Web School"

if ((((str.length)*2).toString()) === "34" ) {
  console.log("good")
}

dashes()

if (((str[str.indexOf("W")]).toLowerCase()) === "w") {
  console.log('good')
}

dashes()

if (typeof (str.length) === "number") {
  console.log("good")
}

dashes()

if (str.slice(0,6).repeat(2) === "ElzeroElzero") {
  console.log("GOOD")
}