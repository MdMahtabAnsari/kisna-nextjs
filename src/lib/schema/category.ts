import {z} from "zod/v4";
import { id } from "./common";

export const createCategory = z.object({
    parentId: id.optional(),
    name: z.string().min(3).max(30).regex(/^[a-zA-Z0-9\s]+$/, "Name must be alphanumeric and can include spaces"),
});