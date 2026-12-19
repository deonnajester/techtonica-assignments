import { useState } from "react"
import "./App.css"

alert("Flip the coin is a quick game of luck where one player picks heads and the other player picks tails before a coin is thrown in the air and when it hits the surface area being used. Whichever side faces up when it lands wins. It is used as a fast way to determine a discision or a friendly game between friends. The odds are 50/50! Do you need a tie breaker... try the 'Best Two out of Three' flips Enjoy!!" ); // I made the comment that this is a function. After researching on google this is called a method not a function because i did not use function before the method
// 


// This is the section where i add the useState information. I understand useState is the functionality of how the game will react with the player. Definition from REACT - useState is a built-in React Hook that lets you add and manage state variables inside functional components
function App(){ 
  // using const means that the varible will not change later
  // Fuctions for the game: coin-fliping, coin-result, heads or tails
  // 
  //
  const [coinFlipping, setCoinFlipping] = useState(false); // const declares the variable [param1 is the varable, peram2 is for the functioning of the variable]
  const [userChoice, setUserChoice] = useState(null);
  const [coinResult, setCoinResult] = useState(null);
  const [correctGuesses, setCorrectGuesses] = useState(0); // feedback from PR

  function handleFlip(choice) {
   if (coinFlipping) return;

   setUserChoice(choice);
   setCoinFlipping(true);

setTimeout(() => {
  let result;
  if (Math.random() < 0.5) {
    result = "HEADS";
  } else {
    result = "TAILS";
  }
  
  setCoinResult(result);
  if (choice == coinResult){setCorrectGuesses(correctGuesses => correctGuesses + 1)} // feedback from PR
  setCoinFlipping(false);
}, 1000); // this helps my coin to not continously flip
  }


  return (
      <section id="center">
        <div className="coin-section"> 
          <h1>Flip This Coin</h1>

<div className={`coin ${coinFlipping ? "flipping" : ""}`}>
        {coinFlipping ? "......." : coinResult || "FLIP"}
      </div>
          <p>
           A game of chance to be had with one another. There is a 50/50 chance split that you would land on heads or tails
          </p>
        </div>

        <div>
          <p>
            Correct Guesses:{correctGuesses}
          </p>
        </div> 

        <div>
        <button disabled={coinFlipping} onClick={() => handleFlip("HEADS")}>
          Heads
        </button>
        <button disabled={coinFlipping} onClick={() => handleFlip("TAILS")}>
          Tails
        </button>
      </div>
      </section>
  );
}

export default App; // i can not believe i was researchig to figure why my react was not working properly. To my surprise, it is always small situations and debugging is helpful.