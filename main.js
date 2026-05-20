
let body = document.querySelector('body');
body.style.backgroundColor = 'red';
let color = ['red', 'black', 'blue', 'green', 'yellow'];

function fn() {
    let randColor = Math.floor(Math.random() * color.length);
    body.style.backgroundColor = color[randColor];
};