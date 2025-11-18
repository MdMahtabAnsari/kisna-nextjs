import React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export interface ProductSearchProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    className?: string;
    placeholder?: string;
}

/**
 * Simple product search input component
 */
export const ProductSearch: React.FC<ProductSearchProps> = ({
    className = "",
    placeholder = "Search products...",
    ...inputProps
}) => {
    return (
        <div className={`flex flex-col sm:flex-row gap-4 p-4 bg-gray-50 rounded-xl border ${className}`}>
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                    aria-label="Search products"
                    placeholder={placeholder}
                    className="pl-10 bg-white border-gray-200"
                    {...inputProps}
                />
            </div>
        </div>
    );
};
