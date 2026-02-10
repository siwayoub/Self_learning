function showDetails(a, b, c) {
    let greeting; 
    let age; 
    let hiring; 
    let isTrue = "You are AVAILABLE for Hiring" ;
    let isFalse = "You are NOT AVAILABLE for Hiring" ;
    let sentence;
   
    typeof a === 'string' 
    ? greeting = `Hello ${a}` 
    : typeof a === 'number'
    ? age = `Your age is ${a}`
    : typeof a === 'boolean' && a === true
    ? hiring = isTrue
    : hiring = isFalse

    typeof b === 'string' 
    ? greeting = `Hello ${b}` 
    : typeof b === 'number'
    ? age = `Your age is ${b}`
    : typeof b === 'boolean' && b === true
    ? hiring = isTrue
    : hiring = isFalse

    typeof c === 'string' 
    ? greeting = `Hello ${c}` 
    : typeof c === 'number'
    ? age = `Your age is ${c}`
    : typeof c === 'boolean' && c === true
    ? hiring = isTrue
    : hiring = isFalse
    
    sentence = (`${greeting}, ${age}, ${hiring}`)                                             
    return sentence
}

console.log(showDetails("Ayoub",23,false))
console.log(showDetails(23,true,"Ayoub"))
console.log(showDetails(false,"Ayoub",23))

