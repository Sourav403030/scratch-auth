
import EmailTemplate from '@/components/EmailTemplate';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendVerificationEmail({email, otp, firstName, lastName}) {
  try {
    const { data, error } = await resend.emails.send({
      from: 'Scratch-Auth <verify@souravsanjay.com>',
      to: email,
      subject: 'Scratch-Auth OTP Verification',
      react: EmailTemplate({otp, firstName, lastName}),
    });
    return {success: true, message: "verification email sent successfully"}

    }catch(emailError){
        // Log the error and return failure response
        console.log("Error sending verification email", emailError);
        return {success: false, message: "Failed to send verification email"}
    }
}