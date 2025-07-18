import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { useEffect } from "react";
import { useRef } from "react";

function App() {
  const [messages, setMessages] = useState<string[]>(["hi there", "hello"]);
  const wsRef = useRef<WebSocket | null>(null);



 useEffect(() => {
  const ws = new WebSocket("ws://localhost:8080");
  
  ws.onopen = () => {
    console.log("WebSocket connected");
    // Send join message after connection is established
    ws.send(JSON.stringify({
      type: "join",
      payload: { roomId: "blue" },
    //  username:"user1"
    }));
  };

  ws.onmessage = (event) => {
    setMessages((m) => [...m, event.data]);
  };

  wsRef.current = ws;

  // Cleanup on unmount
  return () => {
    ws.close();
  };
}, []);

  return (
    <>
      <div
        className="h-screen flex flex-col"
        style={{ backgroundColor: "#161618" }}
      >
        {/* Header */}
        <div
          className="border-b border-gray-800 p-4"
          style={{ backgroundColor: "#161618" }}
        >
          <h1 className="text-white text-xl font-semibold">Chat App</h1>
        </div>

        {/* Messages Area */}
        <div
          className="flex-1 p-6 overflow-y-auto space-y-4"
          style={{ backgroundColor: "#161618" }}
        >
          {messages.map((msg, idx) => (
            <div key={idx} className="flex">
              <div
                className="text-black p-4 rounded-2xl max-w-md shadow-lg border border-gray-700"
                style={{ backgroundColor: "#FFFFB5" }}
              >
                <p className="text-sm leading-relaxed">{msg}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div
          className="border-t border-gray-800 p-4"
          style={{ backgroundColor: "#161618" }}
        >
          <div className="flex space-x-3">
            <input
              id="messageInput"
              type="text"
              className="flex-1 text-black border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-600"
              style={{ backgroundColor: "#FFFFB5" }}
              placeholder="Message..."
            />
            <button
              onClick={() => {
                const message = document.getElementById("messageInput")?.value;
                if (wsRef.current) {
                  wsRef.current.send(
                    JSON.stringify({
                      type: "chat",
                      payload: {
                        message: message,
                      },
                    })
                  );
                }
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
