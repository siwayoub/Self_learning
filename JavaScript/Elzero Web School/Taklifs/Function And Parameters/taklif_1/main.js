function sayHello(theName, theGender) {
  let gender = "";
  if (typeof theGender === "string" && theGender.toLowerCase() === "male") {
    gender = "Mr";
  } else if (
    typeof theGender === "string" &&
    theGender.toLowerCase() === "female"
  ) {
    gender = "Miss";
  } else {
    return `Hello ${theName}`;
  }
  return `Hello ${gender} ${theName}`;
}

// Needed Output
console.log(sayHello("Osama", "Male")); // "Hello Mr Osama"
console.log(sayHello("Eman", "Female")); // "Hello Miss Eman"
console.log(sayHello("Sameh")); // "Hello Sameh"
