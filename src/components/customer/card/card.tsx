import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, Calendar, Wallet, Star, QrCode } from "lucide-react";
import { CldImage } from 'next-cloudinary';
import { cn } from "@/lib/utils";
import { getCardTypeBadge } from "@/components/card/card-row";
import { Information } from "@/lib/schema/api-response/card";
import { CardTypeEnum } from "@/lib/schema/card";
import { CardStatusEnum } from "@/lib/schema/card";
import { Skeleton } from "@/components/ui/skeleton";

interface Prop {
    card: Information
}

export function RewardCard({
    card
}: Prop) {
    // Get card styling based on type
    const getCardStyle = (cardType: CardTypeEnum) => {
        switch (cardType) {
            case 'VIP':
                return "bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700";
            case 'PREMIUM':
                return "bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600";
            case 'STANDARD':
                return "bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700";
            default:
                return "bg-gradient-to-r from-gray-500 via-gray-600 to-gray-700";
        }
    };

    // Get card title based on type
    const getCardTitle = (cardType: CardTypeEnum) => {
        switch (cardType) {
            case 'VIP':
                return "VIP Elite Card";
            case 'PREMIUM':
                return "Gold Reward Card";
            case 'STANDARD':
                return "Silver Reward Card";
            default:
                return "Reward Card";
        }
    };

    // Format card number with masking
    const formatCardNumber = (number: string) => {
        if (number.length === 16) {
            return `${number.slice(0, 4)}-****-****-${number.slice(-4)}`;
        }
        return number;
    };

    // Format expiry date
    const formatExpiryDate = (date: Date) => {
        return date.toLocaleDateString('en-US', {
            month: '2-digit',
            year: 'numeric'
        });
    };

    // Get status color
    const getStatusColor = (cardStatus: CardStatusEnum) => {
        switch (cardStatus) {
            case 'ACTIVE':
                return 'text-green-200';
            case 'BLOCKED':
                return 'text-red-200';
            case 'EXPIRED':
                return 'text-orange-200';
            case 'PENDING':
                return 'text-yellow-200';
            case 'REJECTED':
                return 'text-red-300';
            default:
                return 'text-gray-200';
        }
    };

    // Get type icon
    const getTypeIcon = (cardType: CardTypeEnum) => {
        switch (cardType) {
            case 'VIP':
                return <Star className="h-8 w-8 text-purple-100" />;
            case 'PREMIUM':
                return <CreditCard className="h-8 w-8 text-yellow-100" />;
            case 'STANDARD':
                return <Wallet className="h-8 w-8 text-blue-100" />;
            default:
                return <CreditCard className="h-8 w-8 text-gray-100" />;
        }
    };

    const isActive = card.status === 'ACTIVE';

    return (
        <Card className={cn(
            getCardStyle(card.type),
            "text-white relative overflow-hidden",
            !isActive && "opacity-75",
        )}>
            {/* Background pattern */}
            <div className="absolute inset-0 bg-black/10 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:20px_20px] opacity-20" />

            <CardHeader className="relative">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-white text-xl font-bold">
                            {getCardTitle(card.type)}
                        </CardTitle>
                        <div className="flex items-center space-x-2 mt-1">
                            <span className={cn("text-sm font-medium", getStatusColor(card.status))}>
                                {status}
                            </span>
                            <span className="text-white/70">•</span>
                            <div className="flex items-center text-white/70 text-sm">
                                <Calendar className="h-3 w-3 mr-1" />
                                Expires: {formatExpiryDate(card.expiryDate)}
                            </div>
                        </div>
                    </div>
                    {getTypeIcon(card.type)}
                </div>
            </CardHeader>

            <CardContent className="relative">
                <div className="space-y-4">
                    {/* Card Holder Name */}
                    <div>
                        <div className="text-sm text-white/70 uppercase tracking-wide">
                            Card Holder
                        </div>
                        <div className="text-lg font-semibold truncate">
                            {card.cardHolder}
                        </div>
                    </div>

                    {/* Card Number */}
                    <div>
                        <div className="text-sm text-white/70 uppercase tracking-wide">
                            Card Number
                        </div>
                        <div className="text-2xl font-mono font-bold tracking-wider">
                            {formatCardNumber(card.cardNumber)}
                        </div>
                    </div>

                    {/* Points and QR Code */}
                    <div className="pt-2 border-t border-white/20">
                        <div className="flex justify-between items-center">
                            {/* Points Section */}
                            <div className="flex-1">
                                <div className="text-sm text-white/70 uppercase tracking-wide">
                                    Reward Points
                                </div>
                                <div className="text-2xl font-bold">
                                    {card.points.toFixed(2)}
                                </div>
                            </div>

                            {/* QR Code Section */}
                            <div className="flex flex-col items-center ml-4">
                                <div className="text-xs text-white/70 uppercase tracking-wide mb-1">
                                    QR Code
                                </div>
                                <div className="relative bg-white p-2 rounded-lg shadow-lg">
                                    <CldImage
                                        src={card.url ? card.url : ``} // Use full URL if provided, else use public ID
                                        alt={`QR Code for card ${card.cardNumber}`}
                                        width={80}
                                        height={80}
                                        className="rounded"
                                        crop="fill"
                                        gravity="center"
                                        quality="auto"
                                        format="auto"
                                        loading="lazy"
                                    />
                                    {/* QR Code icon overlay for loading state */}
                                    <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded opacity-0 hover:opacity-20 transition-opacity">
                                        <QrCode className="h-6 w-6 text-gray-600" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Status indicator for inactive cards */}
                    {!isActive && (
                        <div className="mt-3 p-2 bg-black/30 rounded-lg">
                            <p className="text-sm text-center">
                                {status === 'BLOCKED' && '🚫 Card is currently blocked'}
                                {status === 'EXPIRED' && '⏰ Card has expired'}
                                {status === 'PENDING' && '⏳ Card activation pending'}
                                {status === 'REJECTED' && '❌ Card application rejected'}
                            </p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}

// Usage example component

// Alternative version with larger QR code for scanning
export function RewardCardWithLargeQR({
    card
}: Prop) {
    // Get card styling based on type
    const getCardStyle = (cardType: string) => {
        switch (cardType) {
            case 'VIP':
                return "bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700";
            case 'PREMIUM':
                return "bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600";
            case 'STANDARD':
                return "bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700";
            default:
                return "bg-gradient-to-r from-gray-500 via-gray-600 to-gray-700";
        }
    };

    // Get card title based on type
    const getCardTitle = (cardType: CardTypeEnum) => {
        switch (cardType) {
            case 'VIP':
                return "VIP Elite Card";
            case 'PREMIUM':
                return "Gold Reward Card";
            case 'STANDARD':
                return "Silver Reward Card";
            default:
                return "Reward Card";
        }
    };

    // Format card number with masking
    const formatCardNumber = (number: string) => {
        if (number.length === 16) {
            return `${number.slice(0, 4)}-****-****-${number.slice(-4)}`;
        }
        return number;
    };

    // Format expiry date
    const formatExpiryDate = (date: Date) => {
        return new Date(date).toLocaleTimeString('en-IN',{
            month: '2-digit',
            year: 'numeric',
            day: '2-digit',
        })
    };

    // Get status color
    const getStatusColor = (cardStatus: CardStatusEnum) => {
        switch (cardStatus) {
            case 'ACTIVE':
                return 'text-green-200';
            case 'BLOCKED':
                return 'text-red-200';
            case 'EXPIRED':
                return 'text-orange-200';
            case 'PENDING':
                return 'text-yellow-200';
            case 'REJECTED':
                return 'text-red-300';
            default:
                return 'text-gray-200';
        }
    };

    const isActive = card.status === 'ACTIVE';

    return (
        <Card className={cn(
            getCardStyle(card.type),
            "text-white relative overflow-hidden",
            !isActive && "opacity-75"
        )}>
            {/* Background pattern */}
            <div className="absolute inset-0 bg-black/10 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:20px_20px] opacity-20" />

            <CardHeader className="relative">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-white text-xl font-bold">
                            {getCardTitle(card.type)}
                        </CardTitle>
                        <div className="flex items-center space-x-2 mt-1">
                            <span className={cn("text-sm font-medium", getStatusColor(card.status))}>
                                {status}
                            </span>
                            <span className="text-white/70">•</span>
                            <div className="flex items-center text-white/70 text-sm">
                                <Calendar className="h-3 w-3 mr-1" />
                                Expires: {formatExpiryDate(card.expiryDate)}
                            </div>
                        </div>
                    </div>
                    {getCardTypeBadge(card.type)}
                </div>
            </CardHeader>

            <CardContent className="relative">
                <div className="space-y-4">
                    {/* Card Info */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <div className="text-sm text-white/70 uppercase tracking-wide">
                                Card Holder
                            </div>
                            <div className="text-lg font-semibold truncate">
                                {card.cardHolder}
                            </div>
                        </div>
                        <div>
                            <div className="text-sm text-white/70 uppercase tracking-wide">
                                Card Number
                            </div>
                            <div className="text-lg font-mono font-bold">
                                {formatCardNumber(card.cardNumber)}
                            </div>
                        </div>
                    </div>

                    {/* Points and Large QR */}
                    <div className="pt-2 border-t border-white/20">
                        <div className="flex justify-between items-center">
                            <div>
                                <div className="text-sm text-white/70 uppercase tracking-wide">
                                    Points
                                </div>
                                <div className="text-3xl font-bold">
                                    {card.points}
                                </div>
                            </div>

                            {/* Large QR Code */}
                            <div className="bg-white p-3 rounded-xl shadow-xl">
                                <CldImage
                                    src={card.url ? card.url : ``} // Use full URL if provided, else use public ID
                                    alt={`QR Code for card ${card.cardNumber}`}
                                    width={120}
                                    height={120}
                                    className="rounded-lg"
                                    crop="fill"
                                    gravity="center"
                                    quality="auto"
                                    format="auto"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Status indicator */}
                    {!isActive && (
                        <div className="mt-3 p-2 bg-black/30 rounded-lg">
                            <p className="text-sm text-center">
                                {status === 'BLOCKED' && '🚫 Card is currently blocked'}
                                {status === 'EXPIRED' && '⏰ Card has expired'}
                                {status === 'PENDING' && '⏳ Card activation pending'}
                                {status === 'REJECTED' && '❌ Card application rejected'}
                            </p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}

export const RewardCardSkeleton: React.FC = () => (
    <Card className="bg-gradient-to-r from-gray-500 via-gray-600 to-gray-700 text-white relative overflow-hidden opacity-75">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-black/10 bg-[radial-gradient(white_1px,transparent_1px)] [background-size:20px_20px] opacity-20" />

        <CardHeader className="relative">
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle>
                        <Skeleton className="h-6 w-40 mb-2" />
                    </CardTitle>
                    <div className="flex items-center space-x-2 mt-1">
                        <Skeleton className="h-4 w-16" />
                        <span className="text-white/70">•</span>
                        <Skeleton className="h-4 w-24" />
                    </div>
                </div>
                <Skeleton className="h-8 w-8 rounded-full" />
            </div>
        </CardHeader>

        <CardContent className="relative">
            <div className="space-y-4">
                {/* Card Holder Name */}
                <div>
                    <div className="text-sm text-white/70 uppercase tracking-wide">
                        Card Holder
                    </div>
                    <Skeleton className="h-5 w-32" />
                </div>

                {/* Card Number */}
                <div>
                    <div className="text-sm text-white/70 uppercase tracking-wide">
                        Card Number
                    </div>
                    <Skeleton className="h-6 w-44" />
                </div>

                {/* Points and QR Code */}
                <div className="pt-2 border-t border-white/20">
                    <div className="flex justify-between items-center">
                        {/* Points Section */}
                        <div className="flex-1">
                            <div className="text-sm text-white/70 uppercase tracking-wide">
                                Reward Points
                            </div>
                            <Skeleton className="h-6 w-16" />
                        </div>

                        {/* QR Code Section */}
                        <div className="flex flex-col items-center ml-4">
                            <div className="text-xs text-white/70 uppercase tracking-wide mb-1">
                                QR Code
                            </div>
                            <Skeleton className="h-20 w-20 rounded-lg" />
                        </div>
                    </div>
                </div>

                {/* Status indicator for inactive cards */}
                <div className="mt-3 p-2 bg-black/30 rounded-lg">
                    <Skeleton className="h-4 w-40 mx-auto" />
                </div>
            </div>
        </CardContent>
    </Card>
);
