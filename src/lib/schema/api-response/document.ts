import {z} from 'zod/v4';



export const docTypeEnum = z.enum(['PHOTO','AADHAAR_BACK','AADHAAR_FRONT'])
export type DocTypeEnum = z.infer<typeof docTypeEnum>;

export const documentSchema = z.object({
    id: z.uuid(),
    type: docTypeEnum,
    url: z.string()
});


export type DocumentSchema = z.infer<typeof documentSchema>;