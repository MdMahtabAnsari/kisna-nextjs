'use client'
import { RechargeStatusEnum } from '@/lib/schema/recharge'
import { DayEnum } from '@/lib/schema/day'
import { FilterCard } from '@/components/recharge/filter-card'
import { Building } from 'lucide-react'; // Import icon for shop filter
import {api} from '@/trpc/react';

interface Props {
    status: RechargeStatusEnum | 'ALL';
    day: DayEnum | 'ALL';
    shopId: string | 'ALL';
    onStatusChange: (status: string) => void;
    onDayChange: (day: string) => void;
    onShopChange: (shopId: string | 'ALL') => void;
    searchTerm: string;
    onSearchTermChange: (searchTerm: string) => void;
}

export function TransectionFilterCard({
    status,
    day,
    shopId,
    onStatusChange,
    onDayChange,
    onShopChange,
    searchTerm,
    onSearchTermChange
}: Props) {

    const {data} = api.admin.shop.getShopsIdAndName.useQuery();

   

    // Create shop options for custom filter
    const shopOptions = [
        { value: "ALL", label: "All Shops" },
        ...(data?.map(shop => ({
            value: shop.id,
            label: shop.name
        })) || [])
    ];

    // Define custom filters array
    const customFilters = [
        {
            value: shopId,
            onChange: onShopChange,
            placeholder: "Select Shop",
            icon: Building,
            options: shopOptions
        }
    ];

    // Clear filters handler
    const handleClearFilters = () => {
        onSearchTermChange('');
        onDayChange('ALL');
        onStatusChange('ALL');
        onShopChange('ALL');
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
            customFilters={customFilters}

            // General settings
            title="Transaction Filters"
            showClearButton={true}
            onClearFilters={handleClearFilters}
        />
    );
}