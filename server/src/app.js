import express from 'express'
import { apiResponse } from './utils/apiResponse.js';
import 'dotenv/config'
import cors from 'cors'
import cookieParser from 'cookie-parser';
import { app } from './socket.js';

app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cookieParser())

app.use(cors({
  origin: process.env.Cors,
  methods: ['GET', 'POST', 'PUT', 'DELETE','PATCH'], // as needed
  credentials: true
}));

app.get('/', async(req, res) => {  
 res.status(200).json(
        new apiResponse(200,{msg:"Server is Active"} , "Success")
    )
});

import sendFeedback from './controller/feedbackController/feebback.controller.js'
app.post('/api/v1/feedback',sendFeedback)

import adminRoute from './routes/admin.route.js'
app.use('/api/v1',adminRoute)


import studentRoute from './routes/student.route.js'
app.use('/api/v1',studentRoute)



import facultyRoute from './routes/faculty.route.js'
app.use('/api/v1',facultyRoute)

import dropDownRoute from './routes/dropdown.route.js'
app.use('/api/v1',dropDownRoute)



export {app}