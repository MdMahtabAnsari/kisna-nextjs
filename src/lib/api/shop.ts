import { apiClient } from "./api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";
import { ShopFilter } from "@/lib/schema/shop";
import { IdObj } from "@/lib/schema/common";


export const getShopsCountWithThisMonth = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/admin/shops/count/with-this-month');
        return response.data;
    } catch (error) {
        console.error('Error fetching shops count with this month:', error);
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
}

export const getShopsWithFilter = async (filter: ShopFilter): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/admin/shops/filters', {
            params: filter
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching shops with filter:', error);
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
}
export const closeShop = async (body: IdObj): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.put('/api/admin/shops/close', body);
        return response.data;
    } catch (error) {
        console.error('Error closing shop:', error);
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
}

export const openShop = async (body: IdObj): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.put('/api/admin/shops/running', body);
        return response.data;
    } catch (error) {
        console.error('Error opening shop:', error);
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
}

export const getActiveShopCount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/admin/shops/count/running');
        return response.data;
    } catch (error) {
        console.error('Error fetching active shop count:', error);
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
}

export const getAllShopsWithIdAndName = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/admin/shops/all');
        return response.data;
    } catch (error) {
        console.error('Error fetching all shops with ID and name:', error);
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
}
