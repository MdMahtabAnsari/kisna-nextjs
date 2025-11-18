import { FilterCard } from '@/components/recharge/filter-card'
import { DayEnum } from '@/lib/schema/day'
import { OrderStatusName } from '../../../generated/prisma'

interface Props {
    status: OrderStatusName | 'ALL';
    day: DayEnum | 'ALL';
    onStatusChange: (status: string) => void;
    onDayChange: (day: string) => void;
    searchTerm: string;
    onSearchTermChange: (searchTerm: string) => void;
}

export function OrderFilterCard({
    status,
    day,
    onStatusChange,
    onDayChange,
    searchTerm,
    onSearchTermChange
}: Props) {



    // Create shop options for custom filter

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
                { value: "PLACED", label: "Placed" },
                { value: "OBSERVATION", label: "Observation" },
                { value: "CONFIRMED", label: "Confirmed" },
                { value: "PACKED", label: "Packed" },
                { value: "SHIPPED", label: "Shipped" },
                { value: "OUT_FOR_DELIVERY", label: "Out for Delivery" },
                { value: "DELIVERED", label: "Delivered" },
                { value: "CANCELLED", label: "Cancelled" },
                { value: "REFUNDED", label: "Refunded" },
                { value: "RETURNED", label: "Returned" }
            ]}
            showStatusFilter={true}

            // Custom filters (Shop filter)

            // General settings
            title="Transaction Filters"
            showClearButton={true}
            onClearFilters={handleClearFilters}
        />
    );
}