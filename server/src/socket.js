import { Server } from "socket.io";
import http from 'http'
import express from 'express'
import mongoose from "mongoose";

const app = express()

const server = http.createServer(app);

const io = new Server(server, {
    // pingTimeout:60000, if any user not active the close connection to save bandwidth
    cors: {
        origin: process.env.Cors,
        methods: ['GET', 'POST', 'PUT', 'DELETE'], // as needed
        credentials: true
    }

})

const users = {}
export const getReceiverSocketId = (receiverId) => {
    //console.log(users)
    //console.log("users", users[receiverId])
    return users[receiverId]
}


io.on('connection', (socket) => {
    //console.log('new client connected', socket.id)
    const userId = socket.handshake.query.userId

    if (userId) {
        users[userId] = socket.id;
        //console.log("Client Connected", users)
    }


    socket.on('disconnect', () => {
        //console.log('clint disconnected', socket.id)
        delete users[userId]
        io.emit("getOnlineUsers", Object.keys(users))
    })
})


export { io, app, server }