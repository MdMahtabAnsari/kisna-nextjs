import { apiClient } from "./api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";
import { UserFilter,CreateUserSchema,IdentifierObj } from "@/lib/schema/user";
import { IdObj } from "@/lib/schema/common";

export const getUsersCountWithPercentageChange = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/admin/users/count/percentage-change');
        return response.data;
    } catch (error) {
        console.error('Error fetching users count with percentage change:', error);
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

export const getFilteredUsers = async (filter: UserFilter): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/admin/users/filters', {
            params: filter
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching filtered users:', error);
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

export const blockUser = async (body: IdObj): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.put('/api/admin/users/block', body);
        return response.data;
    } catch (error) {
        console.error('Error blocking user:', error);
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

export const unblockUser = async (body: IdObj): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.put('/api/admin/users/unblock', body);
        return response.data;
    } catch (error) {
        console.error('Error unblocking user:', error);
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

export const approveUser = async (body: IdObj): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.put('/api/admin/users/approve', body);
        return response.data;
    } catch (error) {
        console.error('Error approving user:', error);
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

export const createUser = async (body: CreateUserSchema): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.post('/api/admin/users/create', body);
        return response.data;
    } catch (error) {
        console.error('Error creating user:', error);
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

export const getUsersWithoutActiveCard = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/cards/users/active-without-card');
        return response.data;
    } catch (error) {
        console.error('Error fetching users without active card:', error);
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

export const isIdentifierAvailable = async (params: IdentifierObj): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get('/api/users/is-available', {
           params
        });
        return response.data;
    } catch (error) {
        console.error('Error checking identifier availability:', error);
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
