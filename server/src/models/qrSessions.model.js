import {Schema,model} from 'mongoose'


const qrSessionSchema = new Schema({
    classId: {
        type: Schema.Types.ObjectId,
        ref: 'Class',
        required: true
    },
    // qrToken:{
    //     type: String,
    //     required: true
    // },
    // startTime: {
    //     type: Date,
    //     required: true
    // },
    // endTime: {
    //     type: Date,
    //     required: true
    // },
    facultyId: {
        type: Schema.Types.ObjectId,
        ref: 'Faculty',
        required: true
    },    
    subjectId: {
        type: Schema.Types.ObjectId,
        ref: 'Subject',
        required: true
    },
      expireAt: { 
        type: Date, 
        required: true, 
        index: { expires: 0 } // This tells MongoDB to delete it at this exact time
    }
    // qrCode: {
    //     type: String,
    //     required: true
    // },
})



export const qrSessionModel = model('QrSession', qrSessionSchema)