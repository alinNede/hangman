let words = [];
let selectedWord = [];
let lives = 7;
let wordRandomIndex = undefined;
let nrOfHiddenLetters = undefined;
let hitPoints = undefined;

let hiddenLettersContainer = document.getElementById("word-container");
let livesCounterContainer = document.getElementById("lives-count");
let playButton = document.getElementById("play-button");
let hiddenLettersArray = undefined;

function initList() {
    words.push("VALNOR", "SMALL POOL DATA", "I AM FINE", "REPEAT LETTER NOT PENALIZED", 
                "ANIMATION MISSING", "EAZY WAY OUT", "TO DO");
}

function selectRandomWord() {
    wordRandomIndex = Math.floor(Math.random() * words.length);
    selectedWord = words[wordRandomIndex];
}

function manifestHiddenLetters() {
    for (let i = 0; i < nrOfHiddenLetters; ++i) {
        let underlineCharacter = document.createElement("span");
        underlineCharacter.className = "col-blank-underline";
        underlineCharacter.id = "underline";
        hiddenLettersContainer.appendChild(underlineCharacter);    
    }
}

function updateLives(number) {
    lives -= number;
    livesCounterContainer.textContent = lives;
}

function initiateGame() {
    initList();
    selectRandomWord();
    nrOfHiddenLetters = selectedWord.length;
    hitPoints = nrOfHiddenLetters;
    manifestHiddenLetters();
    hiddenLettersArray = document.getElementsByClassName("col-blank-underline");
    updateLives(0);
}

function getLetter() {
    return document.getElementById("letter-input").value.toUpperCase();
}

function checkInput(input) {
    let result = false;
    if (selectedWord.includes(input)) {
        result = true;
    }
    return result;
}

function updateContainer(input) {
    let index = selectedWord.indexOf(input);
    do {
        if (hiddenLettersArray[index].textContent === "") {
            hiddenLettersArray[index].classList.add("modify");
            hiddenLettersArray[index].textContent = input;
            --hitPoints;
        }
        index = selectedWord.indexOf(input, index + 1);
    } while (index != -1);
}

function playGame() {
    if (lives > 0 && hitPoints > 0) {
        let input = getLetter();
        if (input === "") {
            return;
        }
        if (checkInput(input)) {
            updateContainer(input);
            // animation
        } else {
            updateLives(1);
            // animation
        }
        document.getElementById("letter-input").value = "";
    }
    if (lives <= 0 || hitPoints <= 0) {
        endGame();
    }
}

function endGame() {
    if (lives <= 0) {
        document.body.classList.add("lost");
    } else {
        document.body.classList.add("win");
    }
}

initiateGame();
playButton.addEventListener("click", playGame);
