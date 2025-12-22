// let box = document.querySelector("#box");

var arr = [
    {
    team: "CSK",
    primary: "Yellow",
    secondary: "Blue",
},
{
    team: "MI",
    primary: "Blue",
    secondary: "Gold",
},
{
    team: "RCB",
    primary: "Red",
    secondary: "Black",
},
{
    team: "KKR",
    primary: "Purple",
    secondary: "Gold",
},
{
    team: "SRH",
    primary: "Orange",
    secondary: "Black",
},
{
    team: "RR",
    primary: "Pink",
    secondary: "Royal Blue",
},
{
    team: "DC",
    primary: "Blue",
    secondary: "Red",
  },
  {
    team: "PBKS",
    primary: "Red",
    secondary: "Silver",
},
{
    team: "GT",
    primary: "Dark Blue",
    secondary: "Gold",
},
{
    team: "LSG",
    primary: "Light Blue",
    secondary: "Orange",
},
];
// console.log(arr)

// console.log(arr[a])
let btn = document.querySelector("button");
let h1 = document.querySelector("h1");
let body = document.querySelector('body');
btn.addEventListener('click',function(){
    var a = Math.floor(Math.random()*arr.length)
    h1.innerHTML = arr[a].team;
    body.style.backgroundColor = arr[a].primary
    // h1.style.backgroundColor = arr[a].secondary
})