import {z} from 'zod/v4';

export const id = z.uuid({error:"Invalid UUID"});

export const idObj = z.object({
    id
});

export type Id = z.infer<typeof id>;
export type IdObj = z.infer<typeof idObj>;