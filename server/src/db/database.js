import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

async function ConnectionDB(){
    try {
        await mongoose.connect(`${process.env.MONOGO_URL}/${DB_NAME}`);
    } catch (error) {
        //console.error("Error connecting to MongoDB:", error);
    }
}

export default ConnectionDB;