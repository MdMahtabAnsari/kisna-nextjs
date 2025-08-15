import {z} from "zod/v4";
export const userStatus = z.enum(["PENDING", "APPROVED", "BLOCKED"],{error: "Invalid user status"});
export type UserStatus = z.infer<typeof userStatus>;

export const role = z.enum(["USER", "SHOP_OWNER", "ADMIN"],{error: "Invalid user role"});
export type Role = z.infer<typeof role>;