import { useState } from "react";
import "./Game.css";

function Game() {
  const options = ["Rock", "Paper", "Scissors"];

  const [playerChoice, setPlayerChoice] = useState(0);
  const [computerChoice, setComputerChoice] = useState(0);
  const [playerOption, setPlayerOption] = useState("");
  const [computerOption, setComputerOption] = useState("");
  const [winner, setWinner] = useState("");

  const GetPlayerChoice = (item) => {
    const randomNumber = Math.floor(Math.random() * options.length);
    const comChoice = options[randomNumber];


    setPlayerOption(item);
    setComputerOption(comChoice);

    // Decide winner

    /* 
       Here We use item in place of playerOption why, because React useState is async and if we use playerOption we get the  
       previous vlues and result. 

       we use item directly to update the state on current action. Now we got out output.

    */
     

    if (
      (item === "Rock" && comChoice === "Scissors") ||
      (item === "Paper" && comChoice === "Rock") ||
      (item === "Scissors" && comChoice === "Paper")      
    ) {
      setPlayerChoice((prev) => prev + 1);
      setWinner("Player Wins 🎉");
    } else if (item === comChoice) {
      setWinner("It's a Draw 🤝");
    } else {
      setComputerChoice((prev) => prev + 1);
      setWinner("Computer Wins 🤖");
    }
  };

  return (
    <div className="game-container">
      <h1 className="title">Welcome to Rock, Paper, Scissors</h1>
      <div className="buttons">
        {options.map((item) => (
          <button
            key={item}
            className="choice-btn"
            onClick={() => GetPlayerChoice(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="scoreboard">
        <div className="choice-box">
          <p>Your Choice</p>
          <span className="highlight">{playerOption || "-"}</span>
        </div>
        <div className="choice-box">
          <p>Computer Choice</p>
          <span className="highlight">{computerOption || "-"} </span>
        </div>
        <div className="score-box">
          <div>
            <p>Your Score</p>
            <span className="score">{playerChoice}</span>
          </div>
          <div>
            <p>Computer Score</p>
            <span className="score">{computerChoice}</span>
          </div>
        </div>
        <div className="choice-box">
          <p>This Round Winner : {winner}</p>
        </div>
      </div>
    </div>
  );
}

export default Game;
