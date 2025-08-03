import { WebSocketServer } from "ws";
import dotenv from "dotenv"

dotenv.config();

const wss = new WebSocketServer({port: 8080  });

wss.on("connection", (socket) => {
    console.log("user connected")
    socket.send("hello");

    socket.on("message", (e) => {
       socket.send("Hi welcome to you custom chat app")
    })
})

