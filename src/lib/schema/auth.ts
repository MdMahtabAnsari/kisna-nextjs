import {z} from "zod/v4";
import {Role as RolePrisma, UserStatus as UserStatusPrisma} from "@/generated/prisma/client";
import { emailSchema } from "./common/common";
export const userStatus = z.enum(UserStatusPrisma,{error: "Invalid user status"});
export type UserStatus = z.infer<typeof userStatus>;

export const role = z.enum(RolePrisma,{error: "Invalid user role"});
export type Role = z.infer<typeof role>;


export const emailPasswordSchema = z.object({
  email: z.email({error: "Invalid email address"}),
  password: z.string()
        .min(8, "Password must be at least 8 characters")
        .max(100, "Password must be less than 100 characters")
        .regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/,
            "Password must contain at least one uppercase, one lowercase, one number, and one special character"
        ),

});

export type EmailPasswordSchema = z.infer<typeof emailPasswordSchema>;

export const emailAuthSchema = z.object({
  email: emailSchema,
});

export type EmailAuthSchema = z.infer<typeof emailAuthSchema>;