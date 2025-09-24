import {useState} from "react";

function State(){
    const[Count,setCount]=useState(10);

    return(
        <>
           <h2>Counter:{count}</h2>
           <button onClick={()=>setCount(Count+5)}>Increment</button>
           <button onClick={()=>setCount(Count-5)}>Drecrement</button>
        </>
    );
}
export default State;