import {z} from "zod/v4";

export const dayEnum = z.enum(['1', '7', '30'],{error:"Invalid day value"});
export type DayEnum = z.infer<typeof dayEnum>;