function itsMe() {
  return `Iam A Normal Function`;
}

let what = () => "I am an Arrow Function";

console.log(itsMe()); // Iam A Normal Function
console.log(what());


function urlCreate(protocol, web, tld) {
  return `${protocol}://www.${web}.${tld}`;
}

let link = (protocol,web,tld) => `${protocol}://www.${web}.${tld}`;

console.log(urlCreate("https", "elzero", "org")); // https://www.elzero.org
console.log(link('HTTP', 'elzeero', 'org'))