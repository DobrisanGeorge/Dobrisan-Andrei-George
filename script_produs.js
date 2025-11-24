const detalii = document.getElementById("detalii");
const btnDetalii = document.getElementById("btnDetalii");
const dataProdus = document.getElementById("dataProdus");

const luniAn = [
    "Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie",
    "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"
];

detalii.classList.add("ascuns");

const data = new Date();
const ziC = data.getDate();
const lunaC = luniAn[data.getMonth()];
const anC = data.getFullYear();

dataProdus.textContent = ziC + " " + lunaC + " " + anC;

btnDetalii.addEventListener("click", function() {
    detalii.classList.toggle("ascuns");

    if (detalii.classList.contains("ascuns")) {
        btnDetalii.textContent = "Afișează detalii";
    } else {
        btnDetalii.textContent = "Ascunde detalii";
    }
});