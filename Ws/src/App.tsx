import { useState } from 'react'
// import WebSocket from 'ws' // Not needed in browser
import React from 'react'
import { useEffect } from 'react'

import './App.css'

function App() {
  
  const sendMessage = () => {
   

  }

   useEffect(()=>{
   const ws = new WebSocket("ws://localhost:8080");
 
    ws.onmessage = (ev) =>{
      
    }
  },[]);

  return (
   <>
   <div>
   <input type="text" placeholder="Enter the message"></input>
   <button onClick={sendMessage}>Send</button>
   </div>
   </>
  )
}

export default App
