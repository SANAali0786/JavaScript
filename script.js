let choice = ["Rock", "Paper", "Scissor"];
let computerChoice = choice[Math.floor(Math.random() * 3)];
let userChoice = prompt("Enter Rock , Paper or Scissor");

let reslut = "";
if(userChoice === computerChoice){
  result = "Draw!";
}
else if(( userChoice === "Rock" && computerChoice === "Scissor") ||
         ( userChoice === "Paper" && computerChoice === "Rock") ||
         ( userChoice === "Scissor" && computerChoice === "Paper")
){
  result = "You Won!";
}
else{
  result = "Computer Won";
}
document.getElementById("result").innerHTML = `Your choice: ${userChoice}, computer choice: ${computerChoice} → ${result}`