import { apiClient } from "@/lib/api/api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios"
import { RechargeFilter,CreatePayment } from "@/lib/schema/recharge";

export const getTodayRechargeAmount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/shop-owner/recharges/amounts/today");
        return response.data;
    } catch (error) {
        console.error('Error fetching today\'s recharge amount:', error);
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

export const getRechargeCount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/shop-owner/recharges/count");
        return response.data;
    } catch (error) {
        console.error('Error fetching recharge count:', error);
        if (error instanceof AxiosError) {
            return error.response?.data as ApiResponseSchema;
        }
        return {
            message: "An unexpected error occurred",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        };
    }
};


export const getTotalPoints = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/shop-owner/recharges/points/total");
        return response.data;
    } catch (error) {
        console.error('Error fetching total points:', error);
        if (error instanceof AxiosError) {
            return error.response?.data as ApiResponseSchema;
        }
        return {
            message: "An unexpected error occurred",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        };
    }
};

export const getTotalRechargeAmount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/shop-owner/recharges/amounts/total");
        return response.data;
    } catch (error) {
        console.error('Error fetching total recharge amount:', error);
        if (error instanceof AxiosError) {
            return error.response?.data as ApiResponseSchema;
        }
        return {
            message: "An unexpected error occurred",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        };
    }
};

export const getAverageRechargeAmount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/shop-owner/recharges/amounts/average");
        return response.data;
    } catch (error) {
        console.error('Error fetching average recharge amount:', error);
        if (error instanceof AxiosError) {
            return error.response?.data as ApiResponseSchema;
        }
        return {
            message: "An unexpected error occurred",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        };
    }
};

export const getRechargesWithFilters = async (filter: RechargeFilter): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/shop-owner/recharges/filters", { params: filter });
        return response.data;
    } catch (error) {
        console.error('Error fetching recharges with filters:', error);
        if (error instanceof AxiosError) {
            return error.response?.data as ApiResponseSchema;
        }
        return {
            message: "An unexpected error occurred",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        };
    }
};


export const createRechargePayment = async (data: CreatePayment): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.post("/api/shop-owner/recharges/create-payment", data);
        return response.data;
    } catch (error) {
        console.error('Error creating recharge payment:', error);
        if (error instanceof AxiosError) {
            return error.response?.data as ApiResponseSchema;
        }
        return {
            message: "An unexpected error occurred",
            status: "error",
            isOperational: false,
            statusCode: 500,
            data: null
        };
    }
};
