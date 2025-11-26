"use client";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Role,UserStatus } from "@/generated/prisma/client";

interface UserFilterProps {
    searchTerm: string;
    onSearchTermChange: (value: string) => void;
    roleFilter: Role | "ALL";
    onRoleFilterChange: (value: Role | "ALL") => void;
    statusFilter: UserStatus | "ALL";
    onStatusFilterChange: (value: UserStatus | "ALL") => void;
}

export const UserFilter = ({
    searchTerm,
    onSearchTermChange,
    roleFilter,
    onRoleFilterChange,
    statusFilter,
    onStatusFilterChange
}: UserFilterProps) => {
    return (
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => onSearchTermChange(e.target.value)}
                        className="pl-10"
                    />
                </div>
            </div>
            <Select value={roleFilter} onValueChange={onRoleFilterChange}>
                <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="ALL">All Roles</SelectItem>
                    <SelectItem value="USER">Customer</SelectItem>
                    <SelectItem value="SHOP_OWNER">Shop Owner</SelectItem>
                    <SelectItem value="ADMIN">Admin</SelectItem>
                </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={onStatusFilterChange}>
                <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="ALL">All Status</SelectItem>
                    <SelectItem value="PENDING">Pending</SelectItem>
                    <SelectItem value="APPROVED">Approved</SelectItem>
                    <SelectItem value="BLOCKED">Blocked</SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
};