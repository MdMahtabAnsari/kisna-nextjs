import { apiClient } from "./api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";

export const getRegistrationsToday = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/registrations/count/today");
        return response.data;
    } catch (error) {
        if (error instanceof AxiosError) {
            console.error("Error fetching today's registrations:", error.response?.data);
        }
        throw error;
    }
};
