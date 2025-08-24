import {z} from "zod/v4";


export const otpSchema = z.string().length(6, "OTP must be exactly 6 characters long").regex(/^\d+$/, "OTP must contain only digits");

export const emailOTPSchema = z.object({
  email: z.email({error: "Invalid email address"}),
  otp: otpSchema,
});

export type EmailOTPSchema = z.infer<typeof emailOTPSchema>;
export type OTPSchema = z.infer<typeof otpSchema>;

export const otpObjectSchema = z.object({
  otp: otpSchema
});

export type OTPObjectSchema = z.infer<typeof otpObjectSchema>;