const start = document.getElementById("btnStart");
const reset = document.getElementById("btnReset");


let historicoStatus = document.getElementById("historico");

const texto = document.getElementById("mensagem");
console.log(texto);
let aviso = document.getElementById("aviso");

let statusSistema = "desligado";

let estadosSistema = {
    desligado: {
        texto: "Desligado",
        aviso: "",

        bgColorTexto: "rgb(182, 187, 187)",
        bgColorInfo: "rgb(182, 187, 187)",

        btnBgReset: "white",
        btnBgStar: "white",
        desabilitarReset: reset.disable = true,
    },
    iniciando: {
        texto: "Iniciando",
        aviso: "Espere um momento",

        bgColorTexto: "gray",

        btnBgStar: "green",
        btnBgReset: "white",
    },
    ligado: {
        texto: "Ligado",
        aviso: "",

        bgColorTexto: "blue",
        bgColorInfo: "blue",
    },
    manutencao: {
        texto: "Manutenção",
        aviso: "Pressione o botão RESET",

        bgColorInfo: "brown",
        bgColorTexto: "orange",

        btnBgReset: "brown",
        btnBgStar: "rgb(182, 187, 187)",
        desabilitarStart: start.disable = true,
    },
};

function atualizarInterface(statusSistema) {
    const estado = estadosSistema[statusSistema];
    console.log(estado);
    texto.innerText = estado.texto;
    aviso.innerText = estado.aviso ?? "";
    texto.style.backgroundColor = estado.bgColorTexto;
    aviso.style.backgroundColor = estado.bgColorInfo;
    if (estado.btnBgStar) {
        start.style.backgroundColor = estado.btnBgStar;
    }
    if (estado.btnBgReset) {
        reset.style.backgroundColor = estado.btnBgReset;
    }
}

function adicionarHistorico(estadoSistema) {
    const li = document.createElement("li");
    li.innerText = estadoSistema;
    historicoStatus.appendChild(li);
}

start.addEventListener("click", () => {
    switch (statusSistema) {
        case "desligado":
            statusSistema = "iniciando";

            break;
        case "iniciando":
            statusSistema = "ligado";
            break;
        case "ligado":
            statusSistema = "manutencao";
            start.disable = true;
            reset.disable = false;
            break;
    }
    atualizarInterface(statusSistema);
    adicionarHistorico(statusSistema);
});

reset.addEventListener("click", () => {
    if (statusSistema === "manutencao") {
        statusSistema = "desligado";
        start.disable = true;
        reset.disable = false;
        atualizarInterface(statusSistema);
        adicionarHistorico(statusSistema);
    }
});
