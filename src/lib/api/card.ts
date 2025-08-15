import { apiClient } from "./api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";
import { CardFilter } from "@/lib/schema/card";
import { CardStatusFilter,CardPendingSchema } from "@/lib/schema/card";
import { IdObj } from "@/lib/schema/common";

export const getActiveCardsCountWithPercentageChange = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/admin/cards/count/active/percentage-change');
        return response.data;
    } catch (error) {
        console.error('Error fetching active cards count with percentage change:', error);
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

export const getCardsWithFilters = async (filters: CardFilter): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/admin/cards/filters', { params: filters });
        return response.data;
    } catch (error) {
        console.error('Error fetching cards with filters:', error);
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


export const getCardsCountWithStatusFilter = async (filters: CardStatusFilter): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/admin/cards/count/filters', { params: filters });
        return response.data;
    } catch (error) {
        console.error('Error fetching cards count with status filter:', error);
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

export const getPendingCards = async (filters: CardPendingSchema): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/admin/cards/pending', { params: filters });
        return response.data;
    } catch (error) {
        console.error('Error fetching pending cards:', error);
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


export const approveCard = async (body: IdObj): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.put(`/api/admin/cards/approve`, body);
        return response.data;
    } catch (error) {
        console.error('Error approving card:', error);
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


export const rejectCard = async (body: IdObj): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.put(`/api/admin/cards/reject`, body);
        return response.data;
    } catch (error) {
        console.error('Error rejecting card:', error);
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