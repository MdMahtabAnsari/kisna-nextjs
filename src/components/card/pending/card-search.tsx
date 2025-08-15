import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface Props {
    searchTerm: string;
    onSearchChange: (value: string) => void
    placeholder?: string;
}



export function CardSearch({ searchTerm, onSearchChange, placeholder }: Props) {
    return (
        <div className="flex items-center justify-between">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                    placeholder={placeholder || "Search by card number, name, user ID..."}
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="pl-10 w-80"
                />
            </div>
        </div>
    )
}