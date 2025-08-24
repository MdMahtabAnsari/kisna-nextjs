import { apiClient } from "@/lib/api/api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios"
import { CardStatusFilter } from "@/lib/schema/card";
import { CardFilter } from "@/lib/schema/card";
import { CreateCardSchemaShopOwner } from "@/lib/schema/shop-owner/card";


export const getActiveCardCount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/shop-owner/cards/count/active");
        return response.data;
    } catch (error) {
        console.error('Error fetching active card count:', error);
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
        const response = await apiClient.get("/api/shop-owner/cards/count/filters", { params: filters });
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

export const getCardsWithFilters = async (filters: CardFilter): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/shop-owner/cards/filters', { params: filters });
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

export const getDummyCards = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/shop-owner/cards/dummy');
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
        const response = await apiClient.get(`/api/shop-owner/cards/informations/${cardNo}`);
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

export const createCard = async (body: CreateCardSchemaShopOwner): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.post('/api/shop-owner/cards/create', body);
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