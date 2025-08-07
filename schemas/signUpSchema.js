import * as z from "zod";


const signUpSchema = z.object({
    firstName : z.string().trim().min(3, "First name must be at least 3 characters long"),
    lastName: z.string().trim().min(3, "Last name must be at least 3 characters long"),
    email: z.email().trim().toLowerCase(),
    password: z.string().min(6, "Password must be at least 6 characters long"),
    otp: z.number()
})

export default signUpSchema;