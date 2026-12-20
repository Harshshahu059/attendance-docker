import { Schema,model } from "mongoose";

const attendanceSchema = new Schema({
    studentsId:[
         {
        type: Schema.Types.ObjectId,
        ref: 'Student',
        default: null
    }
],
    classId: {
        type: Schema.Types.ObjectId,
        ref: 'Class',
    },
    // qrSessionId: {
    //     type: Schema.Types.ObjectId,
    //     ref: 'QrSession',
    // },
    // status: {
    //     type:Enum,
    //     values: ['present', 'absent', 'late'],
    //     default: 'present',
    // },
    facultyId: {
        type: Schema.Types.ObjectId,
        ref: 'Faculty',
    },
    subjectId:{
        type: Schema.Types.ObjectId,
        ref: 'Subject',
    }
},{timestamps:true})

export const attendanceModel = model('Attendance', attendanceSchema)