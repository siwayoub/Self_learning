let myAdmins = ["Ahmed", "Osama", "Sayed", "Stop", "Samera"];
let myEmployees = [
  "Amgad",
  "Samah",
  "Ameer",
  "Omar",
  "Othman",
  "Amany",
  "Samia",
];

document.write(` <div>We Have ${myAdmins.length} Admins</div>`);
let i=0
while (myAdmins[i].toLowerCase() !== "stop") {
  // if (myAdmins[i].toLocaleLowerCase() === "stop") break adminsLoop;
  document.write(`<div>`);
  document.write(`<h1>The Admin for the team ${i + 1} is ${myAdmins[i]}</h1>`);
  document.write(`<h2>Team members : </h2>`);
  let counter = 0;
  for (let j = 0; j < myEmployees.length; j++) {
    if (
      myEmployees[j].charAt(0).toLocaleLowerCase() ===
      myAdmins[i].charAt(0).toLocaleLowerCase()
    ) {
      counter++;
      document.write(`<p>- ${counter} ) ${myEmployees[j]}</p>`);
    }
  }
  document.write(`</div>`);
  document.write(`<hr>`);
  i++
}

document.write(` <div>We Have X Admins</div>`);
