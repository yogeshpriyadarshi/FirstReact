import { useState,useRef } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Counter from "./component/Counter";
import ScrollToBottom from "./component/ScrollToBottom";
import InfiniteScrolling from "./component/InfiniteScrolling";

function App() {

 
  return (
    <>
    
    <Counter />

    <ScrollToBottom />


    <InfiniteScrolling />
    </>
  );
}

export default App;
