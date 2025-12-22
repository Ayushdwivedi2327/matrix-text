let img = document.querySelector('img');
let love = document.querySelector('#love');

img.addEventListener('dblclick', function () {
    love.style.opacity =1;
    love.style.transform  = 'translate(-50%,-50%) rotate(0deg) scale(1)'
    setTimeout(() => {
        console.log("hi")
    }, 1000);
});
