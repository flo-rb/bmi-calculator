document.addEventListener("DOMContentLoaded", (event) => {
    console.log("DOM fully loaded and parsed");

    const form = document.querySelector('form');

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        calculbmi();

    });
});

function calculbmi() {

    const weight = document.getElementById("weight").value;
    const height = document.getElementById("height").value;

    const imc = weight / (height / 100) ** 2;

    const result = document.getElementById("rst");
    result.innerText = Math.round(imc * 100) / 100;
}