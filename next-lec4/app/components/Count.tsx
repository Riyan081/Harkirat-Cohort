
"use client"
import { useState } from "react";

export  function Button(){
    const [count,setCount] = useState(0);

    return(
<button onClick={()=>{
           setCount(c => c+1);
      }}>Click me nigga {count}</button>

    )
 
}