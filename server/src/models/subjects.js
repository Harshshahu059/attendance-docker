import { Schema, model } from 'mongoose'


const subjectSchema = new Schema({
    facultyId:{
        type:Schema.Types.ObjectId,
        ref:'Faculty',
        required:true
    },
    classId:{
        type:Schema.Types.ObjectId,
        ref:'Class',
        required:true
    },
    subjectName:{
        type:String,
        required:true,
        trim:true,
    },
    subjectCode:{
        type:String,
        required:true,
        trim:true,
        unique:true,
    },
    // department:{
    //     type:String,
    //     required:true,
    //     trim:true,
    // },
    year:{
        type:String,
        required:true,
    },    
    day:{
        type:String,
        required: [true, 'Day is required !!!!'],
        trim: true,
    },
    time:{
        type:String,
        required: [true, 'Time is required !!!!'],
    }
},{timestamps:true})

export const subjectModel = model('Subject', subjectSchema)