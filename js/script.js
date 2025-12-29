
/**
 * Name: Faaz Shaikh
 * Student Number: 400595663
 * Date of File Creation: February 19th, 2025
 * File Description: This file sets game logic, user inputs, etc, for the rock, paper, scissors game.
*/  

window.addEventListener("load", function (event) {

    // Set "form" screen to only be shown
    document.getElementById("menuScreen").style.display = "none";
    document.getElementById("helpScreen").style.display = "none";
    document.getElementById("gameScreen").style.display = "none";

    // Set global variables
    let playerName;
    let playerAge;
    let playerColor;

    // Begin form function
    form()

    /**
    * Ask users for inputs regarding name, age, and color, to then press the sumbit button to
    * complete the form.
    */
    function form() {

        // Set variables
        let name = document.getElementById("name");
        let age = document.getElementById("age");
        let color = document.getElementById("color");
        let hintName = document.getElementById("hintName");
        let hintAge = document.getElementById("hintAge");
        let submitButton = document.getElementById("submitButton");

        // Set variables for if name and age is inputted correctly
        let isNameValid = false;
        let isNumberValid = false;

        /**
        * Function to check of name and age are correctly inputted by the user
        */        
       function checkIfValid() {

            if (isNameValid && isNumberValid) {
                submitButton.disabled = false;

            } else {
                submitButton.disabled = true;
            }
        }

        // Check for user name input
        name.addEventListener("input", function (event) {

            // Trim name to remove leading or trailing spaces
            let nameValue = this.value.trim();

            isNameValid = /^[A-Za-z\s]+$/.test(nameValue);

            if (nameValue === "") {
                isNameValid = false;
                hintName.innerHTML = "";

            } else if (isNameValid) {
                isNameValid = true;
                hintName.innerHTML = "";

            } else {
                isNameValid = false;
                hintName.innerHTML = "Please Enter a valid Name, No Numbers or Symbols";
            }

            // If both age and name valid, user can sumbit
            checkIfValid();

        });

        // Check for age input
        age.addEventListener("input", function (event) {

            if (this.value == "") {
                isNumberValid = false;
                hintAge.innerHTML = "";

            } else if (this.value <= 0) {
                isNumberValid = false;
                hintAge.innerHTML = "Please enter a Valid Age";


            } else if (isNaN(this.value)) {
                isNumberValid = false;
                hintAge.innerHTML = "Please enter a Valid Age";

            } else {
                isNumberValid = true;

            }

            // If both age and name valid, user can sumbit
            checkIfValid();

        });

        // Check for user click on sumbit button
        submitButton.addEventListener("click", function (event) {

            // Set name, age, and color to global variables
            playerName = name.value.trim();
            playerAge = age.value;
            playerColor = color.value;

            localStorage.setItem("playerName", playerName);
            localStorage.setItem("playerAge", playerAge);
            localStorage.setItem("playerColor", playerColor);

            // Switch to menu screen
            menu()

        });
    }

    /**
    * Menu screen for the game, displaying users name, and a how-to-play section before starting the game
    */
    function menu() {

        // Close form screen and open menu screen
        document.getElementById("formScreen").style.display = "none";
        document.getElementById("menuScreen").style.display = "block";

        let helpButton = document.getElementById("helpButton");
        let continueButton = document.getElementById("continueButton");

        // Get text for the game header
        let gameHeader = document.getElementById("gameHeader");

        // Customize with players name
        gameHeader.innerHTML = `Welcome ${playerName}!`;

        // Check if user clicks the help button, then go to help function
        helpButton.addEventListener("click", function (event) {
            help();
        });

        // Check if user wants to continue, then go to the game function
        continueButton.addEventListener("click", function (event) {
            game();
        });

    }

    /**
    * Help screen for the game, displaying to the user the rules and how to play
    */
    function help() {

        // Close menu screen, and open help screen
        document.getElementById("menuScreen").style.display = "none";
        document.getElementById("helpScreen").style.display = "block";

        let goBackButton = document.getElementById("goBackButton");

        // Check if user wants to go back to the menu screen
        goBackButton.addEventListener("click", function (event) {

            // Close help screen, and open menu screen
            document.getElementById("menuScreen").style.display = "block";
            document.getElementById("helpScreen").style.display = "none";
        });

    }

    /**
    * Where the game begins, making the user play aganist an Ai
    */
    function game() {

        // Set game tiles, score, and header, with customized user color input

        let playerTile = document.getElementById("playerTile");

        playerTile.style.backgroundColor = playerColor;

        let aiTile = document.getElementById("aiTile");

        aiTile.style.backgroundColor = playerColor;

        let gameScoreDisplay = document.getElementById("gameScoreDisplay");

        gameScoreDisplay.style.color = playerColor;

        let chooseScoreDisplay = document.getElementById("chooseScoreDisplay");

        chooseScoreDisplay.style.color = playerColor;

        let titleGameHeader = document.getElementById("titleGameHeader");

        titleGameHeader.style.color = playerColor;

        // Close menu and game screen, and open game option screen
        document.getElementById("gameScreen").style.display = "block";
        document.getElementById("menuScreen").style.display = "none";
        document.getElementById("playerVSai").style.display = "none";

        document.getElementById("playAgainButton").style.display = "none";

        // Set variables for the user options
        let rockButton = document.getElementById("rockButton");
        let paperButton = document.getElementById("paperButton");
        let scissorsButton = document.getElementById("scissorsButton");
        let winORlose = document.getElementById("winORlose");
        let nextRoundButton = document.getElementById("nextRoundButton")

        // Will be true if user clicks the picture
        let rock = false;
        let paper = false;
        let scissors = false;

        // Get player and random Ai choice
        let playerChoice = document.getElementById("playerChoice");
        let aiRandom = document.getElementById("aiRandom");

        // Set the score to 0
        let playerScore = 0;
        let aiScore = 0

        // Check if user clicks rock button
        rockButton.addEventListener("click", function (event) {

            // Go to playerVsai screen
            document.getElementById("playerVSai").style.display = "block";
            document.getElementById("choosePage").style.display = "none";

            // Set player choices photo to rock
            playerChoice.src = "images/rock.webp";

            rock = true;

            // Check for ai Choice and see if user wins
            aiChoice();

        });

        // Check if user clicks paper button
        paperButton.addEventListener("click", function (event) {

            // Go to playerVsai screen
            document.getElementById("playerVSai").style.display = "block";
            document.getElementById("choosePage").style.display = "none";

            // Set player choices photo to paper
            playerChoice.src = "images/paper.webp"

            paper = true;

            // Check for ai Choice and see if user wins
            aiChoice();

        });

        // Check if user clicks scissors button
        scissorsButton.addEventListener("click", function (event) {

            // Go to playerVsai screen
            document.getElementById("playerVSai").style.display = "block";
            document.getElementById("choosePage").style.display = "none";

            // Set player choices photo to scissors
            playerChoice.src = "images/scissors.webp"

            scissors = true

            // Check for ai Choice and see if user wins
            aiChoice();

        });

        // Check if user clicks next round button
        nextRoundButton.addEventListener("click", function (event) {

            document.getElementById("playerVSai").style.display = "none";
            document.getElementById("choosePage").style.display = "block";

            rock = false;
            paper = false;
            scissors = false;

        });

        // Checks if user wants to play again
        playAgainButton.addEventListener("click", function (event) {

            if (playerScore === 2 || aiScore === 2) {
                resetGame();
            }

        });

        /**
        * Function to restart the game, setting variables back to the default
        */
        function resetGame() {

            // Set score back to 0
            playerScore = 0;
            aiScore = 0;

            document.getElementById("chooseScoreDisplay").innerText = "0 : 0";
            document.getElementById("gameScoreDisplay").innerText = "0 : 0";
            document.getElementById("winORlose").innerHTML = "";

            // Disable play again button, enable continue button
            document.getElementById("playAgainButton").style.display = "none";
            document.getElementById("nextRoundButton").style.display = "block";

            // Go back to choose game page
            document.getElementById("playerVSai").style.display = "none";
            document.getElementById("choosePage").style.display = "block";

            // Set users choices back to false
            rock = false;
            paper = false;
            scissors = false;
        }

        // If variable is 1, there was a tie, if 2, player won, and if 3, Ai won
        let winlosstieState = 0

        /**
        * Function to determine the choice of the Ai
        */
        function aiChoice() {

            // No current state
            winlosstieState = 0

            winORlose.innerHTML = "";

            // Choose random number form 1-3, 1 being rock, 2 being paper, and 3 being scissors
            let randomNumber = Math.floor(Math.random() * 3) + 1;

            // Game logic on when rock wins, and update Ai or player scores respectively
            if (randomNumber == 1) {
                aiRandom.src = "images/rock.webp";
                if (rock == true) {
                    winORlose.innerHTML = "Game Tied!";
                    winlosstieState = 1
                } else if (paper == true) {
                    winlosstieState = 2
                    playerScore++;
                } else if (scissors == true) {
                    winlosstieState = 3
                    aiScore++;
                }
            }

            // Game logic on when paper wins, and update Ai or player scores respectively
            if (randomNumber == 2) {
                aiRandom.src = "images/paper.webp";
                if (rock == true) {
                    winlosstieState = 3
                    aiScore++;
                } else if (paper == true) {
                    winORlose.innerHTML = "Game Tied!";
                    winlosstieState = 1
                } else if (scissors == true) {
                    winlosstieState = 2
                    playerScore++;

                }
            }

            // Game logic on when scissors wins, and update Ai or player scores respectively
            if (randomNumber == 3) {
                aiRandom.src = "images/scissors.webp";
                if (rock == true) {
                    winlosstieState = 2
                    playerScore++;
                } else if (paper == true) {
                    winlosstieState = 3
                    aiScore++;
                } else if (scissors == true) {
                    winORlose.innerHTML = "Game Tied!";
                    winlosstieState = 1
                }
            }

            // Update and check score
            score()
        }

        /**
        * Function to display the score with customized outputs regarding users age.
        */
        function score() {

            // Update the score on the screen
            chooseScoreDisplay.innerText = `${playerScore} - ${aiScore}`;
            gameScoreDisplay.innerText = `${playerScore} - ${aiScore}`;

            // Check if the game is over first
            if (playerScore === 2) {
                winORlose.innerHTML = "You Won the Game! Good Job";
                document.getElementById("nextRoundButton").style.display = "none";
                document.getElementById("playAgainButton").style.display = "block";
                return;
            }

            if (aiScore === 2) {
                winORlose.innerHTML = "You Lost the Game!";
                document.getElementById("nextRoundButton").style.display = "none";
                document.getElementById("playAgainButton").style.display = "block";
                return;
            }

            // Check if user won or lost the round, and display customized winORlose form users age
            if (winlosstieState == 1) {
                winORlose.innerHTML = "Game Tied!";

            } else if (winlosstieState == 2) {
                if (playerAge < 18) {
                    winORlose.innerHTML = "Round Won, Good Job Young Knight";
                } else {
                    winORlose.innerHTML = "Round Won";
                }
            } else if (winlosstieState == 3) {
                if (playerAge < 18) {
                    winORlose.innerHTML = "Round Lost, Don't Worry Young Knight!";
                } else {
                    winORlose.innerHTML = "Round Lost";
                }
            }

        }
    }

})
