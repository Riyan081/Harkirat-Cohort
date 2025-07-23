"use client"
import { useState } from "react";


export default function bad(){
    const [count, setCount] = useState(0);
    return(
        <div>
        bad
        <button onClick={()=>{
            setCount(c => c+1);
        }}>Click me nigga {count}</button>
        </div>
    )
}

//here chanege will happen - when there are changes happeing use client side component 

//but even client side component is server side renderd and even server side component is server side renderd

//use client when 
// using states
// onClicks 



/*

RFC




*/