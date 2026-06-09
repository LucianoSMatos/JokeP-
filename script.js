const result = document.querySelector('.result');
const yourScore = document.querySelector('#human-score');
const machineScore = document.querySelector('#machine-score');
const escolha = document.querySelector('.escolha')

let humanScoreNumber = 0;
let machineScoreNumber = 0;

const playHuman = (humanChoice) => {
    playTheGame(humanChoice, playMachine());
}

const playMachine = () => {
    const choices = ['rock', 'paper', 'scissors']; // corrigido 'scrissors' para 'scissors'
    const randomNumber = Math.floor(Math.random() * 3);
    return choices[randomNumber];
}

const playTheGame = (human, machine) => {
    if (human === machine) {
        result.innerHTML = "Empate"; // corrigido "Empater" para "Empate"
    } else if (
        (human === 'paper' && machine === 'rock') ||
        (human === 'rock' && machine === 'scissors') ||
        (human === 'scissors' && machine === 'paper')
    ) {
        humanScoreNumber++;
        yourScore.innerHTML = humanScoreNumber;
        result.innerHTML = "Você Ganhou";
    } else {
        machineScoreNumber++;
        machineScore.innerHTML = machineScoreNumber;
        result.innerHTML = "Você Perdeu";
    }
    escolha.textContent = `Humano: ${human} contra Macine: ${machine}`
}