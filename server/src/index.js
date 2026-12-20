import {app} from "./app.js"
import ConnectionDB from "./db/database.js"
import { server } from "./socket.js"

ConnectionDB()
    .then(() => {
        console.log("database connected")
        server.listen(process.env.PORT || 4000, "0,0,0,0" ,() => {
            console.log("Server is active")
        })
    })
    .catch((error) => {
        console.error(`database connected failed!!`, error)
    })
