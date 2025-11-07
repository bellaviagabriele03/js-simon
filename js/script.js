// console.log("Ciao");



// Visualizzare in pagina 5 numeri casuali. Da lì parte un timer di 30 secondi.
// Dopo 30 secondi i numeri scompaiono e appaiono invece 5 input in cui l'utente deve inserire i numeri che ha visto precedentemente, nell'ordine che preferisce.

// Dopo che sono stati inseriti i 5 numeri, il software dice quanti e quali dei numeri da indovinare sono stati individuati.

// NOTA: non è importante l'ordine con cui l'utente inserisce i numeri, basta che ne indovini il più possibile.


const roulesElem = document.querySelector("#roules");
const btnStart = document.querySelector("#start");
const gameElem = document.querySelector("#game");
const formElem = document.querySelector("form")
const colGameElem = document.querySelector("#colgame")
const numUserElem1 = document.querySelector("#numbers1")
const numUserElem2 = document.querySelector("#numbers2")
const numUserElem3 = document.querySelector("#numbers3")
const numUserElem4 = document.querySelector("#numbers4")
const numUserElem5 = document.querySelector("#numbers5")
const counterElem = document.querySelector("#counter")
const finalResult = document.querySelector("#finalresult")


let gameStarted = false;
let simonNumber = [];
let userNumber = [];
let arrayFinal = [];



//quando clicco su bottone inizia: va via la finestra delle regole e compare quella dei numeri 
btnStart.addEventListener("click", function () {
    roulesElem.classList.add("d-none");
    gameElem.classList.remove("d-none");
    gameStarted = true;

    //genero i numeri random e li salvo in un array 
    for (let i = 0; i < 5; i++) {
        let curNumber = getRandomNumber();
        simonNumber.push(curNumber);
    }

    // visualizzo in pagina i numeri random 
    colGameElem.innerHTML = `
            <div>${simonNumber[0]}</div>
            <div>${simonNumber[1]}</div>
            <div>${simonNumber[2]}</div>
            <div>${simonNumber[3]}</div>
            <div>${simonNumber[4]}</div>`;
            console.log(simonNumber);
            


    // condizione che fa sparire la finestra dei numeri generati dopo tot secondi
    // e fa apparire quella del form dove l'utente potrà inserire i numeri 
    if (gameStarted === true) {
        setTimeout(function () {
            gameElem.classList.add("d-none");
            formElem.classList.remove("d-none")
        }, 10000)
    }
    

})


// una volta che l'utente avrà finito di inserire i numeri e clicca conferma:
formElem.addEventListener("submit", function (event) {
    event.preventDefault();
    // vengono presi i numeri inseriti negli input dall'utente 
    let numUtente1 = parseInt(numUserElem1.value);
    let numUtente2 = parseInt(numUserElem2.value);
    let numUtente3 = parseInt(numUserElem3.value);
    let numUtente4 = parseInt(numUserElem4.value);
    let numUtente5 = parseInt(numUserElem5.value);
    // e vengono inseriti in un array 
    userNumber.push(numUtente1, numUtente2, numUtente3, numUtente4, numUtente5);
    console.log(userNumber);
    


    

    //scroll di entrambe le array (quella dell'utente e quella dei numeri random)
    for(let j = 0; j < 5; j++) {
        let curSimonNumber = simonNumber[j];
        let curUserNumber = userNumber[j];

        //controllo dei valori all'interno delle array
        //  se un elemento è uguale a l'altro;
        //      allora viene inserito in un altro array per procedere con la stampa 
        if(curSimonNumber === curUserNumber) {
            arrayFinal.push(simonNumber[j])
        }

        
    }
    finalResult.innerHTML = ` Hai indovinato ${arrayFinal.length} numeri: ${arrayFinal.join(", ") }`

})


function getRandomNumber() {
    let random = parseInt(Math.floor(Math.random() * 10) + 1)
    return random;
}








