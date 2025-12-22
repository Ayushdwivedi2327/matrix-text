let btn = document.querySelector('button');
let body = document.querySelector('body');

let arr = [
  'Hey I am Ayush',
  'I am Stupid',
  'I am Fooool',
  'You are Love bro',
  'Yes, I am ayush'
];

btn.addEventListener('click', function() {
  for(let i = 1; i < 2; i++) {

    let h1 = document.createElement('h1');
    let a = Math.floor(Math.random() * arr.length);
    let x = Math.random() * 95;
    let y = Math.random() * 90;
    let r = Math.random() * 345;
    let s = Math.random() * 1.3;

    h1.style.position = 'absolute';
    h1.style.top = x + '%';
    h1.style.left = y + '%';
    h1.style.rotate = r + 'deg';
    h1.style.scale = s;

    // ⭐ RANDOM RGB COLOR
    h1.style.color = `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`;

    h1.innerHTML = arr[a];
    body.appendChild(h1);
  }
});
