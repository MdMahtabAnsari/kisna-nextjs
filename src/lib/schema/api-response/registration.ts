import {z} from "zod/v4";

export const todayRegistrationsSchema = z.object({
    totalRegistrations: z.number(),
});


export type TodayRegistrationsSchema = z.infer<typeof todayRegistrationsSchema>;