function checker(zName) {
  return function (status) {
    return function (salary) {
      return status === "Available"
        ? `${zName}, My Salary Is ${salary}`
        : `Iam Not Avaialble`;
    };
  };
}

const checking = (z_Name) => (stat) => (salaire) =>
  stat === "Available"
    ? `${z_Name}, My Salary Is ${salaire}`
    : `I am Not Avaialble`;

console.log(checker("Osama")("Available")(4000)); // Osama, My Salary Is 4000
console.log(checker("Ahmed")("Not Available")()); // Iam Not Avaialble
console.log(checking("Ayoub")("Available")(1200));
