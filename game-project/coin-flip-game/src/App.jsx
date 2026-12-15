import { useState } from 'react'
import './App.css'

// This is the section where i add the useState information. I understand useState is the functionality of how the game will react with the player. Definition from REACT - useState is a built-in React Hook that lets you add and manage state variables inside functional components
function App() { 
  // using const means that the varible will not change later
  // Fuctions for the game: coin-fliping, coin-result, heads or tails
  // 
  //
  const [coinFlipping, setFlipping] = useState(0);
  const [userChoice, setUserChoice] = useState(0);
  const [coinResult, setCoinResult] = useState(0);

  return (

      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>

        <div className="coin-section"> 
          <h1>Flip This Coin</h1>
          <p>
           PARAGRAH FILLER
          </p>
        </div>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}>
          Count is {count}
        </button>
      </section>
}
