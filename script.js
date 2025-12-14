let main = document.querySelector("main");
let head = document.querySelector("h1");
let btn = document.querySelector("button");
let count = 0;
btn.addEventListener("click", function () {
    count++;
    head.innerHTML = `You have clicked ${count} times`;

});