const result = document.querySelector('.result');
const yourScore = document.querySelector('#human-score');
const machineScore = document.querySelector('#machine-score');
const escolha = document.querySelector('.escolha')

let humanScoreNumber = 0;
let machineScoreNumber = 0;

const Game_options={
    rock:'rock',
    paper:'paper',
    scissors:'scissors'

}

const playHuman = (humanChoice) => {
    playTheGame(humanChoice, playMachine());
}

const playMachine = () => {
    const choices = [Game_options.rock, Game_options.paper, Game_options.scissors]; // corrigido 'scrissors' para 'scissors'
    const randomNumber = Math.floor(Math.random() * 3);
    return choices[randomNumber];
}

const playTheGame = (human, machine) => {
    if (human === machine) {
        result.innerHTML = "Empate"; // corrigido "Empater" para "Empate"
    } else if (
        (human === Game_options.paper && machine === Game_options.rock) ||
        (human === Game_options.rock && machine === Game_options.scissors) ||
        (human === Game_options.scissors && machine === Game_options.paper)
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