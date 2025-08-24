'use client'
import { RechargeStatusEnum } from '@/lib/schema/recharge'
import { DayEnum } from '@/lib/schema/day'
import { FilterCard } from '@/components/recharge/filter-card'

interface Props {
    status: RechargeStatusEnum | 'ALL';
    day: DayEnum | 'ALL';
    onStatusChange: (status: string) => void;
    onDayChange: (day: string) => void;
    searchTerm: string;
    onSearchTermChange: (searchTerm: string) => void;
}

export function TransectionFilterCard({
    status,
    day,
    onStatusChange,
    onDayChange,
    searchTerm,
    onSearchTermChange
}: Props) {


    
    // Clear filters handler
    const handleClearFilters = () => {
        onSearchTermChange('');
        onDayChange('ALL');
        onStatusChange('ALL');
    };

    return (
        <FilterCard
            // Search
            searchTerm={searchTerm}
            onSearchChange={onSearchTermChange}
            searchPlaceholder="Search transactions..."
            showSearch={true}

            // Date filter
            dateFilter={day}
            onDateFilterChange={onDayChange}
            showDateFilter={true}

            // Status filter
            statusFilter={status}
            onStatusFilterChange={onStatusChange}
            statusOptions={[
                { value: "ALL", label: "All Status" },
                { value: "PENDING", label: "Pending" },
                { value: "COMPLETED", label: "Completed" },
                { value: "FAILED", label: "Failed" },
                { value: "CANCELLED", label: "Cancelled" },
                { value: "REFUNDED", label: "Refunded" }
            ]}
            showStatusFilter={true}

            // Custom filters (Shop filter)

            // General settings
            title="Transaction Filters"
            showClearButton={true}
            onClearFilters={handleClearFilters}

            showExportButton={true}
            exportButtonText='Export Transactions'
        />
    );
}