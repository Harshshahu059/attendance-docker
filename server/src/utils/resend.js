import { Resend } from 'resend';


const emailSender=(to,subject,html)=>{
    const resend = new Resend(process.env.RESEND_API_KEY);

    resend.emails.send({
        from: 'presentra@harshshahu.in',
        to,
        subject,
        html,
    })
}

export default emailSender;