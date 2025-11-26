"use client";
import { useState } from "react";
import { NegotiationCard, NegotiationCardSkeleton } from "./negociation-card";
import { PaginationComponent } from "@/components/page/pagination";
import {api} from "@/trpc/react";
import {toast} from "sonner";

export interface NegotiationProps {
    isOwner: boolean;
    productId: string;
}

export const Negociation = ({ isOwner, productId }: NegotiationProps) => {
    const [page, setPage] = useState<string>('1');
    const [limit,] = useState<string>('10'); // Increased for better grid layout

    const { data, isPending, isError, error } = api.user.negotiation.getNegotiationsByProductId.useQuery({
        productId,
        page: page,
        limit: limit,
    },{
        enabled: !!productId,
    });

    const acceptMutation = api.user.negotiation.acceptNegotiation.useMutation();
    const rejectMutation = api.user.negotiation.rejectNegotiation.useMutation();
    const handleAccept = (id: string) => {
        toast.promise(
            acceptMutation.mutateAsync(id),
            {
                loading: 'Accepting negotiation...',
                success: 'Negotiation accepted!',
                error: (err) => `Error: ${err.message}`,
            }
        );
    }

    const handleReject = (id: string) => {
        toast.promise(
            rejectMutation.mutateAsync(id),
            {
                loading: 'Rejecting negotiation...',
                success: 'Negotiation rejected!',
                error: (err) => `Error: ${err.message}`,
            }
        );
    }

    // Loading State
    if (isPending) {
        return (
            <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, index) => (
                    <NegotiationCardSkeleton key={index} />
                ))}
            </div>
        );
    }
    // Error State
    if (isError) {
        return <div>Error loading negotiations:{error.message}</div>;
    }
    if (data.negotiations.length === 0) {
        return <div>No negotiations found.</div>;
    }

    return (
        <div className="space-y-4">
            {data.negotiations.map((negotiation) => (
                <NegotiationCard
                    key={negotiation.id}
                    negotiation={negotiation}
                    isOwner={isOwner}
                    onAccept={handleAccept}
                    onReject={handleReject}
                />
            ))}
            {data.pagination.totalPages > 1 && (
                <PaginationComponent
                    pageDetails={data.pagination}
                    onPageChange={(page) => setPage(page.toString())}
                />
            )}
        </div>
    );
}