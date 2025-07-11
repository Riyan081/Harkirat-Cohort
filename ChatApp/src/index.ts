import ts from "typescript";
import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

interface User {
  socket: WebSocket;
  room: string;
}

let allSockets: User[] = [];

// [
//     {socket:socket, room:"room1"},
//     {socket:socket2, room:"room2"},
// ]

wss.on("connection", (socket) => {
  socket.on("message", (message) => {
    // @ts-ignore
    const parsedMessage = JSON.parse(message);
    if (parsedMessage.type === "join") {
      allSockets.push({
        socket,
        room: parsedMessage.payload.roomId,
      });
    }

    if(parsedMessage.type === 'chat'){
        const currentUser = allSockets.find((user) => user.socket === socket);
       
        if (currentUser) {
            for(let i=0; i<allSockets.length; i++){
                if(allSockets[i].room === currentUser.room){
                    allSockets[i].socket.send(parsedMessage.payload.message);
                }
            }
        }


    }
  });

  socket.on("disconnnect", () => {
    allSockets = allSockets.filter((s) => s != socket).room;
    console.log("user disconnected");
  });
});
