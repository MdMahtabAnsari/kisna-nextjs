import {z} from 'zod/v4';

export const documentTypeEnum = z.enum(["PHOTO", "AADHAAR_BACK", "AADHAAR_FRONT"], "Invalid document type");

export type DocumentTypeEnum = z.infer<typeof documentTypeEnum>;

export const documentSchema = z.object({
    url: z.url("Invalid URL"),
    type: documentTypeEnum
});

export type DocumentSchema = z.infer<typeof documentSchema>;

export const documents = z.object({
    photo: documentSchema,
    aadhaarFront: documentSchema,
    aadhaarBack: documentSchema
});
