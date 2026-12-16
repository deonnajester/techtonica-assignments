import { useState } from 'react'
import './App.css'

// This is the section where i add the useState information. I understand useState is the functionality of how the game will react with the player. Definition from REACT - useState is a built-in React Hook that lets you add and manage state variables inside functional components
function App() { 
  // using const means that the varible will not change later
  // Fuctions for the game: coin-fliping, coin-result, heads or tails
  // 
  //
  const [coinFlipping, setCoinFlipping] = useState(false); // const declares the variable [param1 is the varable, peram2 is for the functioning of the variable]
  const [userChoice, setUserChoice] = useState(null);
  const [coinResult, setCoinResult] = useState(null);

  function handleFlip(choice) {
   if (coinFlipping) return;

   setUserChoice(choice);
   setCoinFlipping(true);
  }

  return (

      <section id="center">
        <div className="coin-section"> 
          <h1>Flip This Coin</h1>
          <p>
           PARAGRAH FILLER
          </p>
        </div>

        <button disabled={coinFlipping} onClick={() => handleFlip("heads")}>Heads</button>
        <button disabled={coinFlipping} onClick={() => handleFlip("tails")}>Tails</button>
        
      </section>
  )
}
export default App