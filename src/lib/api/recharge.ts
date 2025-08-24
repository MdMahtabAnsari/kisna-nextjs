import { apiClient } from "./api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";
import { RechargeFilter,CreatePayment,VerifyPayment } from "@/lib/schema/recharge";
import { CardTypeObj } from "@/lib/schema/card";


export const getTodayRechargeCount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/recharges/count/today");
        return response.data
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
};


export const getRechargesWithFilters = async (filter: RechargeFilter): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/recharges/filters", { params: filter });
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

export const getPaymentSuccessRate = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/recharges/rate/success");
        return response.data;
    } catch (error) {
        console.error('Error fetching payment success rate:', error);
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

export const getRechargeCount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/recharges/count");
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
        const response = await apiClient.get("/api/admin/recharges/points/total");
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
        const response = await apiClient.get("/api/admin/recharges/amounts/total");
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

export const getExhangeRate =  async(params:CardTypeObj): Promise<ApiResponseSchema> => {
    try{
        const response = await apiClient.get("/api/recharges/exchanges", { params });
        return response.data;
    } catch (error) {
        console.error('Error fetching exchange rate:', error);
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
        const response = await apiClient.post("/api/admin/recharges/create-payment", data);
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

export const verifyRechargePayment = async (data: VerifyPayment): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.post("/api/recharges/verify-payment", data);
        return response.data;
    } catch (error) {
        console.error('Error verifying recharge payment:', error);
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
