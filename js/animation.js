function animationCardCarrossel() {
    const imagens = document.querySelectorAll('[data-img]');

    let cont = 0


    setInterval(() => {
        imagens[cont].classList.add('esconde');
        imagens[cont].classList.remove('img');




        cont++


        if (cont >= 4) {
            cont = 0;

        }
        console.log(cont)
        imagens[cont].classList.remove('esconde');
        imagens[cont].classList.add('img')

    }, 4000);



};

animationCardCarrossel();

function buttonsCarrossel() {
    const buttonCarrossel = document.querySelectorAll('[data-carrossel]');
    let cont = 0;

    buttonCarrossel[cont].classList.add('animacaoButton');
    buttonCarrossel[cont].classList.remove('carrossel');

    setInterval(() => {

        buttonCarrossel[cont].classList.add('carrossel');
        buttonCarrossel[cont].classList.remove('animacaoButton');


        console.log(cont)
        cont++

        if (cont >= buttonCarrossel.length) {
            cont = 0;

        };

        buttonCarrossel[cont].classList.add('animacaoButton');
        buttonCarrossel[cont].classList.remove('carrossel');
    }, 4000);


}

buttonsCarrossel();


function tempoJuntos() {
    const dataNamoro = new Date("2023-06-03T00:00:00");
    const cardAno = document.querySelector("[data-ano]");
    const cardDias = document.querySelector("[data-dias]");
    const cardHoras = document.querySelector("[data-horas]");
    const cardMinutos = document.querySelector("[data-minutos]");
    const cardSegundos = document.querySelector("[data-segundos]");

    const dataComparacao = new Date();
    const dataCerta = dataComparacao - dataNamoro;

    const anos = Math.floor(dataCerta / (1000 * 60 * 60 * 24 * 365));
    const dias = Math.floor(dataCerta / (1000 * 60 * 60 * 24))
    const horas = Math.floor(dataCerta / (1000 * 60 * 60)) % 24;
    const minutos = Math.floor(dataCerta / (1000 * 60)) % 60;
    const segundos = Math.floor(dataCerta / 1000) % 60;

    cardAno.textContent = `${anos}`;
    cardDias.textContent = `${dias}`;
    cardHoras.textContent = `${horas}`;
    cardMinutos.textContent = `${minutos}`;
    cardSegundos.textContent = `${segundos}`;


}

setInterval(tempoJuntos, 1000);

tempoJuntos();