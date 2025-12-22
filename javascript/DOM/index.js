// // // let h = document.querySelector('h1');
// // // // let h2 = document.querySelector("h2");
// // // // console.log(h)
// // // // console.log(h2)
// // // h.innerHTML="change ho jaa"
// // // console.log(h)
// // // h.style.color ="red"
// // // h.style.backgroundColor='green'
// // let div = document.querySelector('#box')
// // div.innerHTML='heyheye'
// // box.style.backgroundColor='blue'
// // console.log(div)
// // let h = document.querySelector("h1");
// // h.innerHTML='ayush'
// // h.style.color = "gold";
// // // h.addEventListener('dblclick',function(){
// // //     console.log("hey cookie")
// // // })
// // let btn = document.querySelector("button");
// // btn.addEventListener("click", function () {
// //   console.log("fuckoff");
// //   btn.innerHTML = "hi my cutie love u yr";
// //   btn.style.backgroundColor = "green";
// //   btn.style.padding = "50px";
// //   btn.style.display = "block";
// //   btn.style.padding = "50px";
// // //   btn.style.padding = "50px";
// // });
// // console.log(h);

// let h = document.querySelectorAll('h2')
// console.log(h)
// h.innerHTML='upp'
let h1 = document.querySelector("h1");
let val = Number(h1.innerHTML);
// let a = 0;
let inc = document.querySelector("#inc");
inc.addEventListener("click", function () {
  // a++;
  val++;
  // a=0;
  h1.innerHTML = val;
});

let dec = document.querySelector("#dec");
dec.addEventListener("click", function () {
  // a++;
  val--;
  // a=0;
  h1.innerHTML = val;
});
let a = 0;
// while()
{
    console.log(Math.floor(Math.random()*1000))
    a++;
}