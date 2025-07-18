import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

interface User {
  socket: WebSocket;
  room: string;
  //username: string;
}

let allSockets: User[] = [];

wss.on("connection", (socket) => {
  socket.on("message", (message) => {
    //@ts-ignore
    const parsedMessage = JSON.parse(message);
    if (parsedMessage.type === "join") {
      console.log("user joined room", parsedMessage.payload.roomId);
      allSockets.push({
        socket,
        room: parsedMessage.payload.roomId,
     //   username: parsedMessage.payload.username,
      });
    }

    if (parsedMessage.type == "chat") {
   console.log("use wanna chat");
      let currentUserRoom = null;
      for (let i = 0; i < allSockets.length; i++) {
        if (allSockets[i].socket === socket) {
          currentUserRoom = allSockets[i].room;
         
        }
      }

      if (currentUserRoom) {
        for (let i = 0; i < allSockets.length; i++) {
          if (allSockets[i].room === currentUserRoom) {
            allSockets[i].socket.send(parsedMessage.payload.message);
          }
        }
      }
    }

    // if(parsedMessage.type == "private"){
    //   console.log("bro wanna talk in private");


    //   const targetUser = allSockets.find(user => user.username === parsedMessage.payload.toUser);

    //   if(targetUser){
    //     targetUser.socket.send(
    //     parsedMessage.payload.message
    //     );
    //   }
    // }
  });

  socket.on("close", () => {
    allSockets = allSockets.filter(user => user.socket !== socket);
  });
});