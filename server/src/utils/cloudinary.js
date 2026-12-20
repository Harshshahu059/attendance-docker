import { v2 as cloudinary } from 'cloudinary'
import { response } from 'express'
import fs from 'fs'

cloudinary.config({
    cloud_name: process.env.CLOUDNIARY_NAME,
    api_key: process.env.CLOUDNIARY_API_KEY,
    api_secret: process.env.CLOUDNIARY_SECRET,
    secure: true // 👈 Forces HTTPS for all generated URLs Now you will recevied the secure_url 
})

const uploadOnCloudinary = async (filepath) => {
    try {
        if (!filepath) return null
        const resource = await cloudinary.uploader.upload(
            filepath, { resource_type: "auto" }
        )
        // //console.log(resource)
        fs.unlinkSync(filepath)
        return resource
    } catch (error) {
        fs.unlinkSync(filepath)
        //console.log("error in  cloudinary", error)
        return null

    }
}

export {uploadOnCloudinary}