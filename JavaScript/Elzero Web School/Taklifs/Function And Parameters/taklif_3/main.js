function ageInTime(theAge) {
  let years = theAge;
  let months = years * 12;
  let weeks = months * 4.4;
  let days = weeks * 7;
  let hours = days * 24;
  let minutes = hours * 60;
  let seconds = minutes * 60;
  if (theAge <= 100) {
    return `
Your age in Various Timing Unites : 
    # Years : ${years} year.
    # Monthes : ${Math.ceil(months)} month.
    # Weeks : ${Math.ceil(weeks)} week.
    # Days : ${Math.ceil(days)} day.
    # Hours : ${Math.floor(hours)} hour.
    # Minutes : ${Math.floor(minutes)} minute.
    # seconds : ${Math.floor(seconds)} seconde.
    `;
  } else {
    return 'Age Out of Range'
  }
}

// Needed Output
console.log(ageInTime(110)); // Age Out Of Range
console.log(ageInTime(38)); // Months Example => 456 Months
