let postTitle = "Ayoub" ;
let postDesp = "Front-end Developper from Morocco";
let postDate = "25/10";

let challenge = `
    <div class="container">
        <div class="card">
            <h2>hello ${postTitle}</h2>
            <p>I am a ${postDesp}</p>
            <p>This Post was released on ${postDate}/2025
        </div>
    </div>
`;


//Variable Challenge
let pagTitle = "Elzero", pagDescription = "Elzero Web School", pagDate="25/10";
let card=`<div>
<h3>Hello ${pagTitle}</h3>
<p>${pagDescription}</p>
<span>${pagDate}</span>
</div>`;
document.write(card.repeat(4))

document.write(challenge)