let start = 0;
let swappedName = "elZerO";


let reversed = [];

function swapper(text) {
  for (let i=start ; i<text.length ; i++) {
  if (text[i].charCodeAt(start) === text[i].toUpperCase().charCodeAt(start))  {
    reversed.push(text[i].toLowerCase())
  } else if (text[i].charCodeAt(start) === text[i].toLowerCase().charCodeAt(start)) {
    reversed.push(text[i].toUpperCase())
  }
}
return reversed.join("")
}

console.log(swapper(swappedName))

// Output
// "ELzERo"