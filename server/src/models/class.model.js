import {Schema, model} from "mongoose";

const classSchema = new Schema({
    className:{
        type:String,
        required: [true, 'Class name is required !!!!'],
        unique:true,
        lowerCase: true,
        trim: true,
    },
    department:{
        type:String,
        required: [true, 'Department is required !!!!'],
        lowerCase: true,
        trim: true,
    },
    year:{
        type:String,
        required: [true, 'Year is required !!!!'],
        trim: true,
    },
    strength:{
        type:Number,
        default:0
    }
},{timestamps:true})

export const classModel = model('Class', classSchema)