import { apiClient } from "../api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";
import { CreateProductSchema,ProductWithPageLimitParams } from "@/lib/schema/product";
import {ProductFilter} from "@/lib/schema/product";

export const createProduct = async (data: CreateProductSchema): Promise<ApiResponseSchema> => {
    try {
        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('description', JSON.stringify(data.description));
        formData.append('price', data.price);
        data.media.forEach((file) => {
            formData.append('media', file);
        });
        formData.append('quantity', data.quantity);
        formData.append('pickupAddressId', data.pickupAddressId);
        const response = await apiClient.post("/api/user/products/create", formData);
        return response.data;
    } catch (error) {
        console.error('Error creating product:', error);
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

export const getUserProducts = async (data: ProductFilter): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/user/products/filters', {params:data});
        return response.data;
    } catch (error) {
        console.error('Error fetching user products:', error);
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

export const getUserProductById = async (productId: string): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get(`/api/user/products/${productId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching user product by ID:', error);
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

export const getProductNegotiations = async (data: ProductWithPageLimitParams): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/user/products/negotiations', { params: data });
        return response.data;
    } catch (error) {
        console.error('Error fetching product negotiations:', error);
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

export const acceptNegotiation = async (negotiationId: string): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.post(`/api/user/products/negotiations/accept/${negotiationId}`);
        return response.data;
    } catch (error) {
        console.error('Error accepting negotiation:', error);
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


export const rejectNegotiation = async (negotiationId: string): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.post(`/api/user/products/negotiations/reject/${negotiationId}`);
        return response.data;
    } catch (error) {
        console.error('Error rejecting negotiation:', error);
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
