
import { ApiError, apiResponse, asyncHandler, uploadOnCloudinary } from "../../utils/utils.js";
import emailSender from "../../utils/resend.js";


const sendFeedback = asyncHandler(async (req, res) => {
    const { name, email, role, rating, message } = req.body;

    console.log(name, email, role, rating, message);

    if (!name || !email || !message || !role || !rating) {
        throw new ApiError(400, "All fields are required");
    }
    const html = `
<div style="margin:0; padding:0; background:#f4f6f8; font-family:Arial, sans-serif;">
  
  <div style="max-width:600px; margin:20px auto; background:#ffffff; border:1px solid #e5e5e5;">
    
    <!-- Header -->
    <div style="background:#4CAF50; color:#ffffff; padding:15px;">
      <h2 style="margin:0; font-size:20px;">New Feedback Received</h2>
    </div>

    <!-- Body -->
    <div style="padding:20px; color:#333; font-size:14px; line-height:1.6;">
      <p>Reference ID: ${Date.now()}</p>
      <p><strong>Name:</strong><br>${name}</p>
      <p><strong>Email:</strong><br>${email}</p>
      <p><strong>Role:</strong><br>${role}</p>
      <p><strong>Rating:</strong><br>${rating} / 5</p>

      <p style="margin-top:15px;"><strong>Message:</strong></p>
      <div style="padding:12px; background:#f9f9f9; border:1px solid #e0e0e0;">
        ${message}
      </div>

    </div>

    <!-- Footer -->
    <div style="background:#fafafa; padding:10px; text-align:center; font-size:12px; color:#777;">
     
      Smart Attendance System • Auto Generated Email
    </div>

  </div>

</div>
`;

    const thankYouHtml = `
<div style="margin:0; padding:0; background:#f4f6f8; font-family:Arial, sans-serif;">
  
  <div style="max-width:600px; margin:20px auto; background:#ffffff; border:1px solid #e5e5e5;">
    
    <!-- Logo -->
    <div style="text-align:center; padding:20px 10px 10px 10px;">
      <img src="https://res.cloudinary.com/dakw5gt2m/image/upload/v1777355498/qo9tcin8dg0qxjdcik56.png" alt="Presentra" style="max-width:150px;">
    </div>

    <!-- Content -->
    <div style="padding:20px; color:#333; font-size:14px; line-height:1.6; text-align:center;">
      
      <h2 style="margin-bottom:10px;">Thank you, ${name}!</h2>

      <p>
        We appreciate you taking the time to share your feedback.  
        Your input helps us continuously improve the Smart Attendance System.
      </p>

      <p style="margin-top:20px;">
        Best regards,<br/>
        <strong>Presentra Team</strong>
      </p>

    </div>

    <!-- Footer -->
    <div style="background:#fafafa; padding:10px; text-align:center; font-size:12px; color:#777;">
    <p>Reference ID: ${Date.now()}</p>
      © Presentra ${new Date().getFullYear()}. All rights reserved.
    </div>

  </div>

</div>
`;

    await emailSender("presentra059@gmail.com", "Feedback Received", html);
    await emailSender(email, "Thank You for Your Feedback", thankYouHtml);
    return res.status(200).json(new apiResponse(200, null, "Feedback sent successfully"));
});

export default sendFeedback;