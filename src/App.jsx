import { useState } from "react";
import "./App.css";
export default function App(){
 const [count, setCount]= useState(0);
  const incrementHandler =() =>{
    setCount((prevValue) => prevValue +1);
  }
  const [countToSet, setCountToSet] =useState(0)

  return(
<>
  <h1>Counter is {count}</h1>
  <div className="card">Count is {count}</div>
  <div>
    <button onClick={()=> incrementHandler(0)} style={{
      margin: "0 5px"
    }} >
       Increase
    </button>
    <button onClick={()=> setCount((count)=>Math.max(count-1,0))}
      style={{
      margin: "0 5px"
    }}>
       Decrease
    </button>
    <button onClick={()=> setCount(0)}
      >
       Reset
    </button>
    <div style={{margin:"10px 0"}}>
          <input 
          style={{
            width:"100px",
            border:'1px solid white',
            margin:'0 5px',
            padding:'0.6em 1.2em',
            borderRadius:'1em'
          }}
          value={countToSet}
          onChange={(e)=>setCountToSet(Number(e.target.value)) }
        type="text"/>
          <button style={{margin: "0 5px"}}
          onClick={()=>{
            setCount(Number(countToSet));
            setCountToSet(0);
          }}
          >{countToSet}</button> 
    </div>
  </div>
</>
);
}