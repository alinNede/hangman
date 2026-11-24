const words = [
    "VALNOR", "YESTERDAY", "GETREADY", "GAMEWORKSWITHSPACE", 
    "PROTOTYPE", "TOWER" 
];

function manifestHiddenLetters(nrOfHiddenLetters) {
    for (let i = 0; i < nrOfHiddenLetters; ++i) {
        const underlineCharacter = document.createElement("span");
        underlineCharacter.className = "col-blank-underline";
        document.getElementById("word-container").appendChild(underlineCharacter);    
    }
}

function selectRandomWord() {
    const wordRandomIndex = Math.floor(Math.random() * words.length);
    return words[wordRandomIndex];
}

function startHangmanGame() {
    const playButton = document.getElementById("play-button");
    const letterInput = document.getElementById("letter-input");  
    let selectedWord = "";
    let lives = 7;
    let hitPoints = 0;
    
    function updateLives(number) {
        lives -= number;
        document.getElementById("lives-count").textContent = lives;
    }
    
    function getLetter() {
        return letterInput.value.toUpperCase();
    }
    
    function checkInput(input) {
        return selectedWord.includes(input);
    }
    
    function getMatchIndexArray(input) {
        const result = [];
        for (let index = selectedWord.indexOf(input); index != -1;) {
            result.push(index);
            index = selectedWord.indexOf(input, index + 1);
        }
        return result;
    }
    
    function updateContainer(input) {
        const hiddenLettersArray = document.getElementsByClassName("col-blank-underline");
        const matchIndex = getMatchIndexArray(input); 
        matchIndex.forEach((index) => {
            if (hiddenLettersArray[index].textContent === "") {
                hiddenLettersArray[index].classList.add("modify");
                hiddenLettersArray[index].textContent = input;
                --hitPoints;
            }
        });
    }
    
    function endGame() {
        if (lives <= 0) {
            document.body.classList.add("lost");
        } else {
            document.body.classList.add("win");
        }    
    }  
    
    function initializeGame() {
        selectedWord = selectRandomWord();
        hitPoints = selectedWord.length;
        manifestHiddenLetters(selectedWord.length);
        updateLives(0);
    }
    
    function playGame() {
        if (lives > 0 && hitPoints > 0) {
            const input = getLetter();
            if (input === "") {
                return;
            }
            if (checkInput(input)) {
                updateContainer(input);
            } else {
                updateLives(1);
            }
            letterInput.value = "";
        }
        if (lives <= 0 || hitPoints <= 0) {
            endGame();
        }
    }
    
    initializeGame();
    playButton.addEventListener("click", playGame);
}

startHangmanGame();