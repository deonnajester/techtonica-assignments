import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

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
