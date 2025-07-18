import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection",(socket)=>{
    console.log("user connected");
    socket.send("hello there"); //send message to client on socket

    socket.on("message",(e)=>{ //received message from client on socket
       if(e.toString() ==="ping"){
              socket.send("pong"); //send message to client on socket
       }
    })
})



