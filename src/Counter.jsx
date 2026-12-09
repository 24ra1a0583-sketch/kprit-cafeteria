import { useState } from "react";

function Counter(){
    let[count,setCount]=useState(0);
    let incLogic = () =>{
        setCount(count+1);
    }
    let decLogic=() =>{
        setCount(count-1);
    }
    
    return(
        <>
        <h1>The Count value is : {count}</h1>
        <button onClick={incLogic}>Increment</button>
        <button onClick={decLogic}>Decrement</button>
        </>
    );
}

export default Counter;