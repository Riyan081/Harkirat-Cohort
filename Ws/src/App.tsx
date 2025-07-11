import { useState } from "react";
// import WebSocket from 'ws' // Not needed in browser
import React from "react";
import { useEffect } from "react";
import { useRef } from "react";
import "./App.css";

function App() {
  const [socket, setSocket] = useState();
  const inputRef = useRef();

  const sendMessage = () => {
    if (!socket) {
      return;
    }
    const message = inputRef.current?.value;
    // @ts-ignore
    socket.send(message);
  };

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    setSocket(ws);

    ws.onmessage = (ev) => { // Handle incoming messages
      console.log("Received message:", ev.data);
      alert(ev.data);
    };
  }, []);

  return (
    <>
      <div>
        <input
          type="text"
          ref={inputRef}
          placeholder="Enter the message"
        ></input>
        <button onClick={sendMessage}>Send</button>
      </div>
    </>
  );
}

export default App;



