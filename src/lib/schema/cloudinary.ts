import { zfd } from "zod-form-data";
import { z } from "zod";


export const cloudinaryUploadSchemaServer = zfd.formData({
    file:zfd.file(),
});

export const cloudinaryUploadSchema = z.object({
    file: z.file(),
});

export type CloudinaryUploadSchema = z.infer<typeof cloudinaryUploadSchema>;