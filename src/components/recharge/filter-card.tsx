import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search, Filter, Calendar, Download } from "lucide-react";

interface FilterOption {
    value: string;
    label: string;
}

interface FilterCardProps {
    // Search props
    searchTerm: string;
    onSearchChange: (value: string) => void;
    searchPlaceholder?: string;
    showSearch?: boolean;

    // Date filter props
    dateFilter?: string;
    onDateFilterChange?: (value: string) => void;
    dateOptions?: FilterOption[];
    showDateFilter?: boolean;

    // Status filter props
    statusFilter?: string;
    onStatusFilterChange?: (value: string) => void;
    statusOptions?: FilterOption[];
    showStatusFilter?: boolean;

    // Additional custom filters
    customFilters?: Array<{
        value: string;
        onChange: (value: string) => void;
        options: FilterOption[];
        placeholder: string;
        icon?: React.ComponentType<{ className?: string }>;
    }>;

    // Export button props
    showExportButton?: boolean;
    exportButtonText?: string;
    onExport?: () => void;
    exportIcon?: React.ComponentType<{ className?: string }>;

    // General props
    title?: string;
    showClearButton?: boolean;
    onClearFilters?: () => void;
}

export const FilterCard = ({
    // Search
    searchTerm,
    onSearchChange,
    searchPlaceholder = "Search...",
    showSearch = true,

    // Date filter
    dateFilter,
    onDateFilterChange,
    dateOptions = [
        { value: "ALL", label: "All Time" },
        { value: "1", label: "Today" },
        { value: "7", label: "Last 7 Days" },
        { value: "30", label: "Last 30 Days" }
    ],
    showDateFilter = true,

    // Status filter
    statusFilter,
    onStatusFilterChange,
    statusOptions = [],
    showStatusFilter = true,

    // Custom filters
    customFilters = [],

    // Export button
    showExportButton = false,
    exportButtonText = "Export",
    onExport,
    exportIcon: ExportIcon = Download,

    // General
    title = "Filters",
    showClearButton = true,
    onClearFilters
}: FilterCardProps) => {

    const handleClearFilters = () => {
        if (onClearFilters) {
            onClearFilters();
        } else {
            // Default clear behavior
            onSearchChange('');
            onDateFilterChange?.('ALL');
            onStatusFilterChange?.('ALL');
            customFilters.forEach(filter => filter.onChange('ALL'));
        }
    };

    const handleExport = () => {
        if (onExport) {
            onExport();
        } else {
            console.warn('Export function not provided');
        }
    };

    // Calculate grid columns based on visible filters
    const visibleFiltersCount = [
        showSearch,
        showDateFilter && dateFilter !== undefined,
        showStatusFilter && statusFilter !== undefined,
        ...customFilters.map(() => true),
        showClearButton,
        showExportButton
    ].filter(Boolean).length;

    const gridCols = Math.min(visibleFiltersCount, 6);

    return (
        <Card className="mb-6">
            <CardHeader>
                <CardTitle className="flex items-center">
                    <Filter className="h-5 w-5 mr-2" />
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className={`grid grid-cols-1 md:grid-cols-${gridCols} gap-4`}>

                    {/* Search Input */}
                    {showSearch && (
                        <div className="max-w-xs">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                                <Input
                                    placeholder={searchPlaceholder}
                                    value={searchTerm}
                                    onChange={(e) => onSearchChange(e.target.value)}
                                    className="pl-10 w-full h-10"
                                />
                            </div>
                        </div>
                    )}

                    {/* Date Filter */}
                    {showDateFilter && dateFilter !== undefined && onDateFilterChange && (
                        <div className="max-w-xs">
                            <Select value={dateFilter} onValueChange={onDateFilterChange}>
                                <SelectTrigger className="w-full h-10">
                                    <Calendar className="h-4 w-4 mr-2" />
                                    <SelectValue placeholder="Date filter" />
                                </SelectTrigger>
                                <SelectContent className="max-h-60 overflow-y-auto">
                                    {dateOptions.map((option) => (
                                        <SelectItem key={option.value} value={option.value}>
                                            {option.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    {/* Status Filter */}
                    {showStatusFilter && statusFilter !== undefined && onStatusFilterChange && statusOptions.length > 0 && (
                        <div className="max-w-xs">
                            <Select value={statusFilter} onValueChange={onStatusFilterChange}>
                                <SelectTrigger className="w-full h-10">
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent className="max-h-60 overflow-y-auto">
                                    {statusOptions.map((option) => (
                                        <SelectItem key={option.value} value={option.value}>
                                            {option.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    {/* Custom Filters */}
                    {customFilters.map((filter, index) => {
                        const IconComponent = filter.icon;
                        return (
                            <div key={index} className="max-w-xs">
                                <Select value={filter.value} onValueChange={filter.onChange}>
                                    <SelectTrigger className="w-full h-10">
                                        {IconComponent && <IconComponent className="h-4 w-4 mr-2" />}
                                        <SelectValue placeholder={filter.placeholder} />
                                    </SelectTrigger>
                                    <SelectContent className="max-h-60 overflow-y-auto">
                                        {filter.options.map((option) => (
                                            <SelectItem key={option.value} value={option.value}>
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        );
                    })}

                    {/* Export Button */}
                    {showExportButton && (
                        <div className="max-w-xs">
                            <Button
                                variant="outline"
                                onClick={handleExport}
                                className="w-full h-10"
                            >
                                <ExportIcon className="h-4 w-4 mr-2" />
                                {exportButtonText}
                            </Button>
                        </div>
                    )}

                    {/* Clear Filters Button */}
                    {showClearButton && (
                        <div className="max-w-xs">
                            <Button variant="outline" onClick={handleClearFilters} className="w-full h-10">
                                Clear Filters
                            </Button>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};