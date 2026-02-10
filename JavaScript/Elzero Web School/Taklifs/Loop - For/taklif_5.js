




// NOT FINISHED YET




let friends = ["Ahmed", "Sayed", "Eman", "Mahmoud", "Ameer", "Osama", "Sameh"];
let letter = "a";


for (let i=letter.indexOf(letter) ; i<friends.length ; i++) {
  if (friends[i].toLowerCase().startsWith(letter)) continue

  console.log(`${letter.length}=>${friends[i]}`)
}


/* Output
"1 => Sayed"
"2 => Eman"
"3 => Mahmoud"
"4 => Osama"
"5 => Sameh"
*/  