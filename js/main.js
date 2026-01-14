function validação() {
    const buttonLogin = document.querySelector('[data-button-login]');

    buttonLogin.addEventListener('click', (event) => {
        event.preventDefault();

        const nossaData = document.querySelector('[data-namoro]');
        const dataCerta = nossaData.value;


        if (dataCerta === "2023-06-03") {
            alert("Data Correta, Seja Bem vinda Amor da minha vida!");
            window.location.href = 'main.html';
        } else if(dataCerta === "") {
            alert("É necessário preencher a data minha vida, tente novamente.")
        } else{
            alert("Data errada minha vida, tente novamente.")
        }


    });


};

validação();