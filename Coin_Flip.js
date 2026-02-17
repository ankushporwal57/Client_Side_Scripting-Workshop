let randomNumber = Math.floor(Math.random() * 100) + 1; 
let status = (randomNumber > 75) ? "You win!" : "You lose."; 
console.log("Number Generated:", randomNumber); 
console.log("Status:", status);