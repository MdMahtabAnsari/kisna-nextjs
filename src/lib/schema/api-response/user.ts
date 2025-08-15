import {z} from 'zod/v4';
import {role, userStatus} from "@/lib/schema/auth";
import { paginationSchema } from '@/lib/schema/page';

export const usersCountWithPercentageChangeSchema = z.object({
    totalUsers: z.number(),
    percentageChange: z.number()
});

export type UsersCountWithPercentageChangeSchema = z.infer<typeof usersCountWithPercentageChangeSchema>;


export const userFilter = z.object({
    id: z.uuid(),
    userId: z.uuid(),
    name: z.string(),
    email: z.string().email(),
    role: role,
    status: userStatus,
    createdAt: z.date()
});

export type UserFilter = z.infer<typeof userFilter>;

export const userFilterWithPagination = z.object({
    users:z.array(userFilter),
    pagination: paginationSchema
});


export type UserFilterWithPagination = z.infer<typeof userFilterWithPagination>;

