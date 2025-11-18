"use client";
import {
    Choicebox,
    ChoiceboxItem,
    ChoiceboxItemContent,
    ChoiceboxItemDescription,
    ChoiceboxItemHeader,
    ChoiceboxItemIndicator,
    ChoiceboxItemSubtitle,
    ChoiceboxItemTitle,
} from '@/components/ui/shadcn-io/choicebox';

import { useQuery } from '@tanstack/react-query';
import { getPickupAddresses } from '@/lib/api/address';
import { PickupAddress } from '../../../../generated/prisma';
import { Skeleton } from '@/components/ui/skeleton';

interface PickupAddressFormProps {
    value: string;
    onChange: (value: string) => void;
}


export const PickupAddressSelect = ({ value, onChange }: PickupAddressFormProps) => {
    const { data, isPending, isError } = useQuery({
        queryKey: ['pickupAddresses'],
        queryFn: getPickupAddresses,
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
    if (isPending) {
        return <Skeleton className='h-10 w-full' />
    }

    if (isError) {
        return <div>Error fetching pickup addresses</div>
    }
    if (!data || data.data.length === 0) {
        return <div>No pickup addresses found</div>;
    }

    return (
        <Choicebox value={value} onValueChange={onChange}>
            {data.data.map((address: PickupAddress) => (
                <ChoiceboxItem key={address.id} value={address.id}>
                    <ChoiceboxItemHeader>
                        <ChoiceboxItemTitle>
                            {address.address}
                        </ChoiceboxItemTitle>
                        <ChoiceboxItemSubtitle>{address.city}, {address.state}- {address.country} - {address.zipCode}</ChoiceboxItemSubtitle>
                        <ChoiceboxItemDescription>
                            {address.phone} | {address.alternatePhone}
                        </ChoiceboxItemDescription>
                    </ChoiceboxItemHeader>
                    <ChoiceboxItemContent>
                        <ChoiceboxItemIndicator />
                    </ChoiceboxItemContent>
                </ChoiceboxItem>
            ))}
        </Choicebox>
    );
};