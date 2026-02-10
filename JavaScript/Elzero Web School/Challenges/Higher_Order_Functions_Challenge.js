let myString = "1,2,3,EE,l,z,e,r,o,_,W,e,b,_,S,c,h,o,o,l,2,0,Z";
let finalString = myString
  .split(",")
  .filter((ele) => isNaN(ele) !== Boolean(isNaN(" ")))
  .reduce((acc, curr) => (acc !== curr ? acc.concat(curr) : ""))
  .replace("_", " ")
  .slice(true, -!false);
console.log(finalString);
