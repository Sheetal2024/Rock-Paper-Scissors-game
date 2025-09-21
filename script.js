document.addEventListener('DOMContentLoaded', () => {
            // Game elements
            const playerScoreElem = document.getElementById('player-score');
            const computerScoreElem = document.getElementById('computer-score');
            const resultText = document.getElementById('result-text');
            const actionMessage = document.getElementById('action-message');
            const playerChoiceElem = document.getElementById('player-choice');
            const computerChoiceElem = document.getElementById('computer-choice');
            const resetBtn = document.getElementById('reset-btn');
            
            // Choice buttons
            const rockBtn = document.getElementById('rock');
            const paperBtn = document.getElementById('paper');
            const scissorsBtn = document.getElementById('scissors');
            
            // Game state
            let playerScore = 0;
            let computerScore = 0;
            let gameActive = true;
            
            // Emojis for choices
            const choices = {
                rock: '✊',
                paper: '✋',
                scissors: '✌️'
            };
            
            // Event listeners for player choices
            rockBtn.addEventListener('click', () => playRound('rock'));
            paperBtn.addEventListener('click', () => playRound('paper'));
            scissorsBtn.addEventListener('click', () => playRound('scissors'));
            
            // Reset button
            resetBtn.addEventListener('click', resetGame);
            
            // Main game function
            function playRound(playerSelection) {
                if (!gameActive) return;
                
                // Remove any existing selected class
                document.querySelectorAll('.choice').forEach(choice => {
                    choice.classList.remove('selected');
                });
                
                // Add selected class to the chosen button
                event.target.classList.add('selected');
                
                // Computer makes a random choice
                const computerSelection = getComputerChoice();
                
                // Display choices
                playerChoiceElem.textContent = choices[playerSelection];
                computerChoiceElem.textContent = choices[computerSelection];
                
                // Determine the winner
                const result = getResult(playerSelection, computerSelection);
                
                // Update UI based on result
                if (result === 'win') {
                    resultText.textContent = 'You Win!';
                    resultText.style.color = '#2ecc71';
                    playerScore++;
                    playerScoreElem.textContent = `Player: ${playerScore}`;
                    playerChoiceElem.classList.add('winner');
                } else if (result === 'lose') {
                    resultText.textContent = 'You Lose!';
                    resultText.style.color = '#e74c3c';
                    computerScore++;
                    computerScoreElem.textContent = `Computer: ${computerScore}`;
                    computerChoiceElem.classList.add('winner');
                } else {
                    resultText.textContent = "It's a Draw!";
                    resultText.style.color = '#3498db';
                }
                
                actionMessage.textContent = `${capitalizeFirstLetter(playerSelection)} vs ${capitalizeFirstLetter(computerSelection)}`;
                
                // Check for game end
                if (playerScore === 5 || computerScore === 5) {
                    endGame();
                }
            }
            
            // Computer choice function
            function getComputerChoice() {
                const choices = ['rock', 'paper', 'scissors'];
                const randomIndex = Math.floor(Math.random() * 3);
                return choices[randomIndex];
            }
            
            // Determine round result
            function getResult(player, computer) {
                if (player === computer) {
                    return 'draw';
                }
                
                if (
                    (player === 'rock' && computer === 'scissors') ||
                    (player === 'paper' && computer === 'rock') ||
                    (player === 'scissors' && computer === 'paper')
                ) {
                    return 'win';
                }
                
                return 'lose';
            }
            
            // End game function
            function endGame() {
                gameActive = false;
                
                if (playerScore > computerScore) {
                    resultText.textContent = 'Congratulations! You won the game!';
                    actionMessage.textContent = 'Click reset to play again';
                } else {
                    resultText.textContent = 'Game over! The computer won.';
                    actionMessage.textContent = 'Click reset to try again';
                }
            }
            
            // Reset game function
            function resetGame() {
                playerScore = 0;
                computerScore = 0;
                gameActive = true;
                
                playerScoreElem.textContent = 'Player: 0';
                computerScoreElem.textContent = 'Computer: 0';
                
                resultText.textContent = '';
                actionMessage.textContent = 'Choose your weapon!';
                
                playerChoiceElem.textContent = '?';
                computerChoiceElem.textContent = '?';
                
                playerChoiceElem.classList.remove('winner');
                computerChoiceElem.classList.remove('winner');
                
                document.querySelectorAll('.choice').forEach(choice => {
                    choice.classList.remove('selected');
                });
            }
            
            // Helper function
            function capitalizeFirstLetter(string) {
                return string.charAt(0).toUpperCase() + string.slice(1);
            }
        });