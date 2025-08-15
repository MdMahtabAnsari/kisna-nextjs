"use client"

import { Button } from "@/components/ui/button"
import { LucideIcon } from "lucide-react"
import { ReactNode } from "react"

interface ActionButton {
    label: string;
    onClick: () => void;
    variant?: 'default' | 'outline' | 'destructive' | 'secondary' | 'ghost' | 'link';
    icon?: LucideIcon;
    disabled?: boolean;
    loading?: boolean;
}

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    actions?: ActionButton[];
    children?: ReactNode;
    className?: string;
}

export function Header({
    title,
    subtitle,
    actions = [],
    children,
    className = ""
}: PageHeaderProps) {
    return (
        <header className={`bg-white shadow-sm border-b ${className}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
                        {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
                    </div>

                    <div className="flex items-center space-x-4">
                        {/* Render action buttons */}
                        {actions.map((action, index) => {
                            const IconComponent = action.icon;
                            return (
                                <Button
                                    key={index}
                                    variant={action.variant || 'default'}
                                    onClick={action.onClick}
                                    disabled={action.disabled || action.loading}
                                >
                                    {IconComponent && <IconComponent className="h-4 w-4 mr-2" />}
                                    {action.loading ? 'Loading...' : action.label}
                                </Button>
                            );
                        })}

                        {/* Custom children */}
                        {children}
                    </div>
                </div>
            </div>
        </header>
    );
}