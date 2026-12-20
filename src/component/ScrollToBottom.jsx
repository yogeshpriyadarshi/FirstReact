import { useEffect, useRef, useState } from "react";

export default function ScrollToBottom(){
    const bottomRef = useRef(null);
    const [user,setUser] = useState([]);
    const [loading, setLoading]= useState(true);

    const newUser = {

        name:"Yogesh Priyadarshi",
        age:30
    };

    const handleBottomref = ()=>{
        bottomRef.current?.scrollIntoView({
            behavior:"smooth"
        })
    }

    useEffect(()=>{
        if(!loading) return;

        for(let i=0; i<50; i++){
            setUser(pre => [...pre, newUser]);
        }
        setLoading(false);
    },[loading]);

    return (
        <>

        <button onClick={()=>setLoading(true)}> Add User </button>
        <button onClick={handleBottomref} > Go to Bottom </button>
        
        {user.map((item,index)=> (
            <div key={index} > name:  {item.name} and age: {item.age} </div>
        ))}

        <div ref={bottomRef}> Bottom Division </div>
        </>
    );
}