// let btn = document.querySelector('button');
// let h1 = document.querySelector('h1')
// btn.addEventListener('click',function()
// {
//    let user =  prompt('Enter the user name')
//     h1.innerHTML='Changing User...'
//     setTimeout(() => {
//         h1.innerHTML = `HI I am ${user}`;

//     }, 1000);
// })
// let a=0;
// let p = setInterval(function(){
//     a++;
//     console.log(a)
// },1)
// setTimeout(() => {
//     clearInterval(p)
// }, 500);
var grow = 0;

let btn = document.querySelector("button");
let h2 = document.querySelector("h2");
let inner = document.querySelector(".inner");
let p;
btn.addEventListener("click", function () {
  btn.style.pointerEvents = "none";
  p = setInterval(() => {
    grow++;
    h2.innerHTML = grow + "%";
    inner.style.width = grow + "%";
    if (grow > 99) {
      clearInterval(p);
    }
  }, 10);
  // setTimeout(() => {
  //     clearInterval(p)
  //     btn.innerHTML = 'Downloaded'
  //     btn.style.opacity=0.5;
  // }, 1001);
});
