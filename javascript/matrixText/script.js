const para = document.querySelector("p");
const text = para.innerText;
const char = "AHSUHGKDJKGNASJKEFSKUUEGHKJNAKsgjkgksijaswuhawaaskdjauwh";
let iteration = 0;
function randomText() {
  const p = text
    .split("")
    .map((chars, index) => {
        if(index<iteration)
            return chars;
      return char.split("")[Math.floor(Math.random() * char.length)];
    })
    .join("");
  para.innerText = p;
  iteration+=0.5;
//   console.log(iteration )
}

setInterval(randomText, 30);