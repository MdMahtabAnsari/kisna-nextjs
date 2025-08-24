import { apiClient } from "./api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";
import { CardFilter, CreateCardSchema } from "@/lib/schema/card";
import { CardStatusFilter, CardPendingSchema,CardNoObj } from "@/lib/schema/card";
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

export const getDummyCards = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/admin/cards/dummy');
        return response.data;
    } catch (error) {
        console.error('Error fetching dummy cards:', error);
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

export const getCardInformation = async (cardNo: string): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get(`/api/admin/cards/informations/${cardNo}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching card information:', error);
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

export const createCard = async (body: CreateCardSchema): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.post('/api/admin/cards/create', body);
        return response.data;
    } catch (error) {
        console.error('Error creating card:', error);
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

export const isCardNoAvailable = async (params: CardNoObj): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/cards/is-available', { params });
        return response.data;
    } catch (error) {
        console.error('Error checking card number availability:', error);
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
