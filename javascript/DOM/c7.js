// let img = document.querySelector('#cursorImg');
// let msg = document.querySelector('h1 span');

// // mousemove → move the image like cursor
// document.addEventListener('mousemove', function (e) {
//     img.style.left = e.pageX + 'px';
//     img.style.top = e.pageY + 'px';
// });

// // Enter + Leave message
// img.addEventListener('mouseenter', function () {
//     msg.innerHTML = 'Chutki se door ho jaa 🤬🤬🤬';
// });

// img.addEventListener('mouseleave', function () {
//     msg.innerHTML = 'Good! ab door hi rhena 😠😠😠';
// });

// // key detection
// document.addEventListener('keydown', function (e) {
//     console.log(e.key);
// });

let body = document.querySelector('body')
let h1 = document.querySelector('h1')
body.addEventListener('keydown',function(dets){
    // console.log(dets.code)
    h1.innerHTML = dets.code
})