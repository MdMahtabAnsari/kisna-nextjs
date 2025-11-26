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

import { Skeleton } from '@/components/ui/skeleton';
import {api} from '@/trpc/react';

interface PickupAddressFormProps {
    value: string;
    onChange: (value: string) => void;
}


export const PickupAddressSelect = ({ value, onChange }: PickupAddressFormProps) => {
    const { data, isPending, isError } = api.user.address.getPickupAddresses.useQuery();
    if (isPending) {
        return <Skeleton className='h-10 w-full' />
    }

    if (isError) {
        return <div>Error fetching pickup addresses</div>
    }
    if (!data || data.length === 0) {
        return <div>No pickup addresses found</div>;
    }

    return (
        <Choicebox value={value} onValueChange={onChange}>
            {data.map((address) => (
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