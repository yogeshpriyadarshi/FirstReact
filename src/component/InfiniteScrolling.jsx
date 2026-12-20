import { useRef, useState } from "react"

export default function InfiniteScrolling(){

    const [users,setUsers]= useState(Array.from({length:10},
        (_,index)=>({id:index,Name:`User ${index}` , age:20 + index })));

    const observerRef = useRef(null);


    return(
        <>

        {users.map(user=> (
            <div key={user.id}>
                <h1> name: {user.Name} </h1>
                <h2>age: {user.age} </h2>
            </div>
        ))}

        <div ref={observerRef} > </div>
        
        
        </>
    )
}