import z from "zod";

export const emailUpdateSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address",
  }),
});

export const nameUpdateSchema = z.object({
  name: z.string().min(3, {
    message: "Name must contain at least 3 characters",
  }),
});

export const passwordUpdateSchema = z.object({
  oldPassword : z.string().min(6, {message : "Password must contains at least 6 characters"}),
  newPassword : z.string().min(6, {message : "Password must contains at least 6 characters"}),
  confirmPassword : z.string({message : "Please enter password again"}),
}).refine((data)=> data.newPassword === data.confirmPassword, {
  message : "Password are don't match.",
  path : ["confirmPassword"]
});