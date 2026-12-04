
/* =====================================
   EFEITO DE DIGITAÇÃO
===================================== */

const typingText = document.getElementById("typingText");

if (typingText) {
    const mensagem = "NEM TODAS AS RESPOSTAS DEVEM SER ENCONTRADAS...";
    let indice = 0;

    function digitarMensagem() {
        if (indice < mensagem.length) {
            typingText.textContent += mensagem.charAt(indice);
            indice++;

            setTimeout(digitarMensagem, 55);
        }
    }

    digitarMensagem();
}

/* =====================================
   ELEMENTOS DA INVESTIGAÇÃO
===================================== */

const stageOne = document.getElementById("stageOne");
const stageTwo = document.getElementById("stageTwo");
const stageThree = document.getElementById("stageThree");
const finalStage = document.getElementById("finalStage");

const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

let progresso = 0;

let dicasUm = 0;
let dicasDois = 0;
let dicasTres = 0;

/* =====================================
   PADRONIZAÇÃO DAS RESPOSTAS
===================================== */

function normalizarResposta(resposta) {
    return resposta
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .replace(/\s+/g, " ")
        .toUpperCase();
}

/* =====================================
   ATUALIZAÇÃO DO PROGRESSO
===================================== */

function atualizarProgresso() {
    progresso++;

    if (progressText) {
        progressText.textContent = progresso + " DE 3";
    }

    if (progressBar) {
        progressBar.style.width = (progresso / 3 * 100) + "%";
    }
}

/* =====================================
   ENIGMA 1 — O SINAL
===================================== */

const answerOne = document.getElementById("answerOne");
const checkOne = document.getElementById("checkOne");
const hintOne = document.getElementById("hintOne");

const feedbackOne = document.getElementById("feedbackOne");
const hintTextOne = document.getElementById("hintTextOne");

function verificarEnigmaUm() {
    if (!answerOne || !feedbackOne) return;

    const resposta = normalizarResposta(answerOne.value);

    if (resposta === "") {
        feedbackOne.textContent = "VOCÊ PRECISA DIGITAR UMA RESPOSTA.";
        feedbackOne.style.color = "#ff3838";
        return;
    }

    if (resposta === "O METEORO MUDOU TUDO") {
        feedbackOne.textContent = "MENSAGEM DECIFRADA. ACESSO AO SEGUNDO ARQUIVO LIBERADO.";
        feedbackOne.style.color = "#45d483";

        if (checkOne) checkOne.disabled = true;
        if (answerOne) answerOne.disabled = true;
        if (hintOne) hintOne.disabled = true;

        atualizarProgresso();

        setTimeout(function () {
            stageOne.classList.add("hidden-stage");
            stageTwo.classList.remove("hidden-stage");

            stageTwo.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 1000);

    } else {
        feedbackOne.textContent = "MENSAGEM INCORRETA. TENTE NOVAMENTE.";
        feedbackOne.style.color = "#ff3838";
    }
}

if (checkOne) {
    checkOne.addEventListener("click", verificarEnigmaUm);
}

if (hintOne) {
    hintOne.addEventListener("click", function () {
        dicasUm++;

        if (dicasUm === 1) {
            hintTextOne.textContent =
                "DICA 01: CADA LETRA FOI SUBSTITUÍDA POR OUTRA TRÊS POSIÇÕES À FRENTE NO ALFABETO.";

        } else if (dicasUm === 2) {
            hintTextOne.textContent =
                "DICA 02: PARA DECIFRAR, VOCÊ PRECISA VOLTAR TRÊS LETRAS.";

        } else {
            hintTextOne.textContent =
                "DICA 03: A PRIMEIRA LETRA DA FRASE ORIGINAL É O. R VOLTA PARA O.";
        }
    });
}

/* =====================================
   ENIGMA 2 — O IMPACTO
===================================== */

const answerTwo = document.getElementById("answerTwo");
const checkTwo = document.getElementById("checkTwo");
const hintTwo = document.getElementById("hintTwo");

const feedbackTwo = document.getElementById("feedbackTwo");
const hintTextTwo = document.getElementById("hintTextTwo");

function verificarEnigmaDois() {
    if (!answerTwo || !feedbackTwo) return;

    const resposta = normalizarResposta(answerTwo.value);

    if (resposta === "") {
        feedbackTwo.textContent = "DIGITE O NOME DO LOCAL.";
        feedbackTwo.style.color = "#ff3838";
        return;
    }

    if (resposta === "DEPOSITO EMPOEIRADO") {
        feedbackTwo.textContent = "LOCAL IDENTIFICADO. ACESSO AO ÚLTIMO ARQUIVO LIBERADO.";
        feedbackTwo.style.color = "#45d483";

        if (checkTwo) checkTwo.disabled = true;
        if (answerTwo) answerTwo.disabled = true;
        if (hintTwo) hintTwo.disabled = true;

        atualizarProgresso();

        setTimeout(function () {
            stageTwo.classList.add("hidden-stage");
            stageThree.classList.remove("hidden-stage");

            stageThree.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 1000);

    } else {
        feedbackTwo.textContent = "LOCAL NÃO IDENTIFICADO. REVISE AS EVIDÊNCIAS.";
        feedbackTwo.style.color = "#ff3838";
    }
}

if (checkTwo) {
    checkTwo.addEventListener("click", verificarEnigmaDois);
}

if (hintTwo) {
    hintTwo.addEventListener("click", function () {
        dicasDois++;

        if (dicasDois === 1) {
            hintTextTwo.textContent =
                "DICA 01: O LOCAL FICAVA NO MAPA ORIGINAL DO FORTNITE.";

        } else if (dicasDois === 2) {
            hintTextTwo.textContent =
                "DICA 02: O METEORO ATINGIU A REGIÃO DURANTE A TEMPORADA 4.";

        } else {
            hintTextTwo.textContent =
                "DICA 03: O NOME BRASILEIRO COMEÇA COM DEPÓSITO E TERMINA COM EMPOEIRADO.";
        }
    });
}

/* =====================================
   ENIGMA 3 — O CÓDIGO
===================================== */

const answerThree = document.getElementById("answerThree");
const checkThree = document.getElementById("checkThree");
const hintThree = document.getElementById("hintThree");

const feedbackThree = document.getElementById("feedbackThree");
const hintTextThree = document.getElementById("hintTextThree");

function verificarEnigmaTres() {
    if (!answerThree || !feedbackThree) return;

    const resposta = normalizarResposta(answerThree.value);

    if (resposta === "") {
        feedbackThree.textContent = "DIGITE A PALAVRA DESCOBERTA.";
        feedbackThree.style.color = "#ff3838";
        return;
    }

    if (resposta === "TRANSMISSOR") {
        feedbackThree.textContent = "CÓDIGO DECIFRADO. TODOS OS REGISTROS FORAM CONCLUÍDOS.";
        feedbackThree.style.color = "#45d483";

        if (checkThree) checkThree.disabled = true;
        if (answerThree) answerThree.disabled = true;
        if (hintThree) hintThree.disabled = true;

        atualizarProgresso();

        setTimeout(function () {
            stageThree.classList.add("hidden-stage");
            finalStage.classList.remove("hidden-stage");

            finalStage.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 1000);

    } else {
        feedbackThree.textContent = "CÓDIGO INCORRETO. TENTE NOVAMENTE.";
        feedbackThree.style.color = "#ff3838";
    }
}

if (checkThree) {
    checkThree.addEventListener("click", verificarEnigmaTres);
}

if (hintThree) {
    hintThree.addEventListener("click", function () {
        dicasTres++;

        if (dicasTres === 1) {
            hintTextThree.textContent =
                "DICA 01: A = 1, B = 2, C = 3. CADA NÚMERO REPRESENTA UMA LETRA.";

        } else if (dicasTres === 2) {
            hintTextThree.textContent =
                "DICA 02: O PRIMEIRO NÚMERO É 20. A VIGÉSIMA LETRA DO ALFABETO É T.";

        } else {
            hintTextThree.textContent =
                "DICA 03: A PALAVRA COMEÇA COM TRAN E TEM A VER COM O ENVIO DE SINAIS.";
        }
    });
}

/* =====================================
   TECLA ENTER PARA ENVIAR RESPOSTAS
===================================== */

if (answerOne) {
    answerOne.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter") verificarEnigmaUm();
    });
}

if (answerTwo) {
    answerTwo.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter") verificarEnigmaDois();
    });
}

if (answerThree) {
    answerThree.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter") verificarEnigmaTres();
    });
}
