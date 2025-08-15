'use client'

import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search } from 'lucide-react'
import { CardStatusEnum } from '@/lib/schema/card'

interface CardFiltersProps {
    searchTerm: string
    statusFilter: CardStatusEnum | 'ALL'
    onSearchChange: (value: string) => void
    onStatusChange: (value: CardStatusEnum | 'ALL') => void
}

export function CardFilters({
    searchTerm,
    statusFilter,
    onSearchChange,
    onStatusChange
}: CardFiltersProps) {
    return (
        <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                        placeholder="Search by card number, customer name, or email..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="pl-10"
                    />
                </div>
            </div>
            <Select value={statusFilter} onValueChange={onStatusChange}>
                <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="ALL">All Status</SelectItem>
                    <SelectItem value="PENDING">Pending</SelectItem>
                    <SelectItem value="ACTIVE">Active</SelectItem>
                    <SelectItem value="BLOCKED">Blocked</SelectItem>
                    <SelectItem value="EXPIRED">Expired</SelectItem>
                </SelectContent>
            </Select>
        </div>
    )
}