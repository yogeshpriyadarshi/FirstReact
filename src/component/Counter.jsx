import { useState } from "react"

 export default function Counter(){
    const [count,setCount] = useState(0);

    return (
        <>
        <div>count: {count } </div>
        <button onClick={()=>setCount(count+1)} >Increase Count </button>
        <button onClick={()=>setCount(count-1)}> Decrease Count </button>
        <button onClick={()=>setCount(0)} > Reset Count </button>
        </>
    );
}