const button = document.getElementById("watchBtn");

button.addEventListener("click", () => {

    alert("Bienvenue sur AnimeFlix !");

});

// Animation automatique du titre

const title = document.querySelector(".logo");

setInterval(() => {

    title.style.color =
    title.style.color === "red" ? "white" : "red";

}, 1000);

