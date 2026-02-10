function getDetails(zName, zAge, zCountry) {
  function namePattern(zName) {
    const splited = zName.split(" ");
    let FName = splited[0];
    let LName = splited[1].charAt(0).toUpperCase();
    return FName + " " + LName;
  }
  function ageWithMessage(zAge) {
    let age = parseInt(zAge);
    return age;
  }
  function countryTwoLetters(zCountry) {
    return zCountry.slice(0, 2).toUpperCase();
  }
  function fullDetails() {
    return `Hello ${namePattern(zName)}, Your Age is ${ageWithMessage(zAge)}, You Live In ${countryTwoLetters(zCountry)}`;
  }
  return fullDetails(); // Do Not Edit This
}

console.log(getDetails("Osama Mohamed", "38 Is My Age", "Egypt"));
// Hello Osama M., Your Age Is 38, You Live In EG

console.log(getDetails("Ahmed ali", "32 Is The Age", "Syria"));
// Hello Ahmed A., Your Age Is 32, You Live In SY
