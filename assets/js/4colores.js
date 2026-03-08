let div1 = document.getElementById("div-1");
let div2 = document.getElementById("div-2");
let div3 = document.getElementById("div-3");
let div4 = document.getElementById("div-4");

div1.addEventListener("click", function() {
    pintar(this, "black");
});

div2.addEventListener("click", function() {
    pintar(this, "black");
});

div3.addEventListener("click", function() {
    pintar(this, "black");
});

div4.addEventListener("click", function() {
    pintar(this, "black");
});

function pintar(elemento, color = "green") {
    elemento.style.backgroundColor = color;
}