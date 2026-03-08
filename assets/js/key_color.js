let color = "";
let keyDiv = document.getElementById("key");

document.addEventListener("keydown", function(event) {

    if (event.key === "a") {
        color = "pink";
        keyDiv.style.backgroundColor = color;

    } else if (event.key === "s") {
        color = "orange";
        keyDiv.style.backgroundColor = color;

    } else if (event.key === "d") {
        color = "skyblue";
        keyDiv.style.backgroundColor = color;

    } else if (event.key === "q") {
        crearDiv("purple");

    } else if (event.key === "w") {
        crearDiv("gray");

    } else if (event.key === "e") {
        crearDiv("brown");
    }
});

function crearDiv(color) {
    let nuevoDiv = document.createElement("div");

    nuevoDiv.style.width = "200px";
    nuevoDiv.style.height = "200px";
    nuevoDiv.style.backgroundColor = color;
    nuevoDiv.style.border = "1px solid black";

    document.body.appendChild(nuevoDiv);
}