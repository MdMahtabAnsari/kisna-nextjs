"use client";
import { FilterCard } from "@/components/recharge/filter-card";
import { CardStatusEnum } from "@/lib/schema/card";

interface Props {
    status: CardStatusEnum | "ALL";
    onStatusChange: (status: string) => void;
    searchTerm: string;
    onSearchTermChange: (searchTerm: string) => void;
}

export function CardFilterCard({
    status,
    onStatusChange,
    searchTerm,
    onSearchTermChange,
}: Props) {
    // Clear filters handler
    const handleClearFilters = () => {
        onSearchTermChange("");
        onStatusChange("ALL");
    };

    return (
        <FilterCard
            // Search
            searchTerm={searchTerm}
            onSearchChange={onSearchTermChange}
            searchPlaceholder="Search Cards..."
            showSearch={true}
            // Status filter

            // Custom filters (Shop filter)
            customFilters={[
                {
                    value: status,
                    onChange: onStatusChange,
                    placeholder: "Select Status",
                    options: [
                        { value: "ALL", label: "All Status" },
                        { value: "ACTIVE", label: "Active" },
                        { value: "PENDING", label: "Pending" },
                        { value: "EXPIRED", label: "Expired" },
                        { value: "BLOCKED", label: "Blocked" },
                        { value: "REJECTED", label: "Rejected" },
                    ],
                },
            ]}
            // General settings
            title="Card Filters"
            showClearButton={true}
            onClearFilters={handleClearFilters}
            showExportButton={true}
            exportButtonText="Export Cards"
        />
    );
}

