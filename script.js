function play(userchoice){
    const choices = [ 'rock', 'paper', 'scissors'];
    const computerchoice = choices[Math.floor(Math.random() * 3)];
    let result = "";
    if(userchoice === computerchoice){
        result = "It's a tie!";
    }
    else if (userchoice === "rock" && computerchoice === "scissors" ||
             userchoice === "paper" && computerchoice === "rock" ||
             userchoice === "scissors" && computerchoice === "paper") {
        result = "You win!";
    }
    else {
        result = "Computer wins!";
    }
    document.getElementById("result").innerHTML 
    = `You chose: ${userchoice} <br> 
    Computer chose: ${computerchoice} <br>
     ${result}`;
}
