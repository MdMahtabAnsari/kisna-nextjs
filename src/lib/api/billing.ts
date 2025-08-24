import { apiClient } from "./api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";
import { PageLimitSchema } from "@/lib/schema/page";
import { BillingFilter, RechargeAndTransectionFilter } from "@/lib/schema/billing";

export const getShopPerformance = async (params: PageLimitSchema) => {
    try {
        const response = await apiClient.get("/api/admin/billing/shops/performance", {
            params
        });
        return response.data;
    } catch (error) {
        if (error instanceof AxiosError) {
            return error.response?.data as ApiResponseSchema;
        }
        return {
            message: "An unexpected error occurred",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }
    }
}

export const getBillingtransactions = async (filter: BillingFilter): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/billing/transections/filters", {
            params: filter
        });
        return response.data;
    } catch (error) {
        if (error instanceof AxiosError) {
            return error.response?.data as ApiResponseSchema;
        }
        return {
            message: "An unexpected error occurred",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }
    }
}

export const getCardInformation = async (cardId: string): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get(`/api/admin/billing/cards/informations/${cardId}`);
        return response.data;
    } catch (error) {
        if (error instanceof AxiosError) {
            return error.response?.data as ApiResponseSchema;
        }
        return {
            message: "An unexpected error occurred",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }
    }
}

export const getCardStatistics = async (cardId: string): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get(`/api/admin/billing/cards/statistics/${cardId}`);
        return response.data;
    } catch (error) {
        if (error instanceof AxiosError) {
            return error.response?.data as ApiResponseSchema;
        }
        return {
            message: "An unexpected error occurred",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }
    }
}

export const getCardActivites = async (params: RechargeAndTransectionFilter): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/billing/cards/activities", {
            params
        });
        return response.data;
    } catch (error) {
        if (error instanceof AxiosError) {
            return error.response?.data as ApiResponseSchema;
        }
        return {
            message: "An unexpected error occurred",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        }
    }
}


