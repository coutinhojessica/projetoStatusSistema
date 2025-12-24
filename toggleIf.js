const btn = document.getElementById("btn");
const texto = document.getElementById("mensagem");
let contador = 0;

btn.addEventListener("click", () => {
    contador++;
    if (contador === 1) {
        texto.innerText = "Iniciando";
        texto.style.backgroundColor = "gray";
    } else if (contador === 2) {
        texto.innerText = "Ligado";
        texto.style.backgroundColor = "blue";
    } else if (contador === 3) {
        texto.innerText = "Manutenção";
        texto.style.backgroundColor = "orange";
    } else if (contador === 4) {
        texto.innerText = "Desligado";
        texto.style.backgroundColor = "rgb(182, 187, 187)";
        contador = 0;
    }
});
