import {z} from 'zod/v4';

import {role,userStatus} from "@/lib/schema/auth";
import {page, limit} from "@/lib/schema/page";

export const userFilter = z.object({
    identifier:z.string().optional(),
    role: role.optional(),
    status: userStatus.optional(),
    page,
    limit
})

export type UserFilter = z.infer<typeof userFilter>;