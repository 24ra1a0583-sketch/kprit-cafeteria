import { useState } from "react";

function Like(){
    let[like,setlike]=useState(0);
    let[dislike,setdislike]=useState(0);
    let llogic=()=>{
        setlike(like+1);
    }
    let dlogic=()=>{
        setdislike(dislike+1);
    }
    let reslog=()=>{
        setlike(0),setdislike(0);
    }
    return(
        <>
        <h1>No of Likes: {like}</h1>
        <button onClick={llogic}>Like</button>
        <h1>no of dislikes:{dislike}</h1>
        <button onClick={dlogic}>Unlike</button>
        <h1>Reset the data</h1>
        <button onClick={reslog}>Reset</button>
        </>
    );
}
export default Like;