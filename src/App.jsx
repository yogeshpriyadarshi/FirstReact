import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const increaseCount = ()=>{
    setCount(count+1);
  }

  const decreaseCount = ()=>{
    setCount(count-1);
  }

  const resetCount = ()=>{
    setCount(0);
  }

  return (
    <>
      <div> {count} </div>
      <button onClick={increaseCount} >increase count </button>
      <button onClick={decreaseCount} >decrease count </button>
      <button onClick={resetCount}>reset count </button>
    </>
  );
}

export default App;
