let RandomNumber=(parseInt)((Math.random()*100 +1)) // using let because we have to generate a new no. when game restarts
const submit=document.querySelector("#subt");
const userinput=document.querySelector("#guessField");
const guesses=document.querySelector(".guesses");
const remaining=document.querySelector(".lastResult");
const lowOrHi = document.querySelector('.lowOrHi');
const startOver = document.querySelector('.resultParas');
const p=document.createElement('p');

let prevGuess = [];
let numGuess = 1;
let playGame = true;
if(playGame){
    submit.addEventListener('click',function(e){
        e.preventDefault();
        const guess=parseInt(userinput.value);
        validate(guess)
    });
}
function validate(guess){
    if(isNaN(guess))
    {
        alert("Please Enter a Valid Number");
    }
    else if(guess<1) alert("Enter a number greater than 1");
    else if(guess>100) alert("Enter a number less than 100");
    else{
        prevGuess.push(guess)
        if(numGuess===10){
        displayGuess(guess);
        displayMessage(`Game Over The Random Number was ${RandomNumber}`);
        endGame();}
        else{
            displayGuess(guess);
            checkGuess(guess);
        }
    }
}
function checkGuess(guess)
{
    if (guess === RandomNumber) {
        displayMessage(`You guessed it right!`);
        endGame();
    } else if (guess < RandomNumber) {
        displayMessage(`Number is TOO low`);
    } else if (guess > RandomNumber) {
        displayMessage(`Number is TOO high`);
    }
}
function displayGuess(guess) {
    userinput.value = '';
    guesses.innerHTML += `${guess}, `;
    numGuess++;
    remaining.innerHTML = `${11 - numGuess}`;
}
function displayMessage(message) {
    lowOrHi.innerHTML = `<h2>${message}</h2>`;
}
function endGame() {
    userinput.value = '';
    userinput.setAttribute('disabled', '');
    p.classList.add('button');
    p.innerHTML = `<h2 id="newGame">Start new Game</h2>`;
    startOver.appendChild(p);
    playGame = false;
    newGame();
}

function newGame() {
    const newGameButton = document.querySelector('#newGame');
    newGameButton.addEventListener('click', function () {
        RandomNumber = parseInt(Math.random() * 100 + 1);
        prevGuess = [];
        numGuess = 1;
        lowOrHi.innerHTML='';
        guesses.innerHTML = '';
        remaining.innerHTML = `${11 - numGuess}`;
        userinput.removeAttribute('disabled');
        startOver.removeChild(p);
        playGame = true;
    });
}
