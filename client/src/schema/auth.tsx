import z from "zod";

export const registerSchema = z.object({
    name : z.string().min(3, {message : "Name must contains at least 3 characters"}),
    email : z.string().email().nonempty(),
    password : z.string().min(6, {message : "Password must contains at least 6 characters"})
});

export const loginSchema = z.object({
    email : z.string().email().nonempty(),
    password : z.string().min(6, {message : "Password must contains at least 6 characters"})
});

export const updateProfileSchema = z.object({
  name: z.string().min(3, {
    message: "Name must contain at least 3 characters",
  }),

  email: z.string().email({
    message: "Please enter a valid email address",
  }),

  password: z
    .string()
    .optional()
    .refine(
      (value) => !value || value.length >= 6,
      {
        message: "Password must contain at least 6 characters",
      }
    ),
});

export const resetPasswordSchema = z.object({
  newPassword : z.string().min(6, {message : "Password must contains at least 6 characters"}),
  confirmPassword : z.string({message : "Please enter password again"}),
}).refine((data)=> data.newPassword === data.confirmPassword, {
  message : "Password are don't match.",
  path : ["confirmPassword"]
});


export const forgotPasswordSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address",
  })
})