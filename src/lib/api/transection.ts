import { apiClient } from "./api";
import { ApiResponseSchema } from "@/lib/schema/api-response/api-response";
import { AxiosError } from "axios";
import { TransectionFilter } from "@/lib/schema/transection";

export const getTransactionPercentageChange = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/transections/revenue/percentage-change");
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
        };
    }
};


export const getTodayTransactionCount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/transections/count/today");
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
        };
    }
};


export const getTodayRevenue = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/transections/revenue/today");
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
        };
    }
};

export const getTotalTransactionAmount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/transections/amounts/total");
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
        };
    }
};

export const getTotalTransactionCount = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/transections/count/total");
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
        };
    }
};

export const getFilteredTransactions = async (filter: TransectionFilter): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/transections/filters", { params: filter });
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
        };
    }
};

export const getTodayRevenuePercentageChange = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/transections/revenue/percentage-change/today");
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
        };
    }
};

export const getTodayTransactionCountPercentageChange = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/transections/count/total/today/percentage-change");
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
        };
    }
};

export const getTodayAvgPercentageChange = async (): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get("/api/admin/transections/amounts/average/today/percentage-change");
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
        };
    }
};

export const getTodayRevenuePercentageChangeWithShopId = async (shopId: string): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get(`/api/admin/transections/revenue/percentage-change/today/${shopId}`);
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
        };
    }
};

export const getTodayTransectionCountPercentageChangeWithShopId = async (shopId: string): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get(`/api/admin/transections/count/total/today/percentage-change/${shopId}`);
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
        };
    }
};

export const getTodayAvgPercentageChangeWithShopId = async (shopId: string): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get(`/api/admin/transections/amounts/average/today/percentage-change/${shopId}`);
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
        };
    }
};

export const getUniqueUsersCountWithShopId = async (shopId: string): Promise<ApiResponseSchema> => {
    try {
        const response = await apiClient.get(`/api/admin/transections/count/users/unique/${shopId}`);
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
        };
    }
};
