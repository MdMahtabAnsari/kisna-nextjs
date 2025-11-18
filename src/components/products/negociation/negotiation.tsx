import { NegotiationWithUserAndPagination } from "@/lib/schema/api-response/user/product";
import { getProductNegotiations, acceptNegotiation, rejectNegotiation } from "@/lib/api/user/product";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { NegotiationCard, NegotiationCardSkeleton } from "./negociation-card";
import { PaginationComponent } from "@/components/page/pagination";

export interface NegotiationProps {
    isOwner: boolean;
    productId: string;
}

export const Negociation = ({ isOwner, productId }: NegotiationProps) => {
    const [page, setPage] = useState<string>('1');
    const [limit,] = useState<string>('10'); // Increased for better grid layout

    const { data, isPending, isError } = useQuery({
        queryKey: ["product-negotiations", productId, page, limit],
        queryFn: () => getProductNegotiations({ productId, page, limit }),
        enabled: !!productId,
    });
    const acceptMutation = useMutation({
        mutationKey: ["accept-negotiation", productId, page, limit],
        mutationFn: (negotiationId: string) => acceptNegotiation(negotiationId),
        onSuccess: (data, variables,result, context) => {
            if (data.status === "success") {
                context.client.invalidateQueries({ queryKey: ["product-negotiations", productId, page, limit] });
                return data.data;
            }
            return null;
        },
    });

    const rejectMutation = useMutation({
        mutationKey: ["reject-negotiation", productId, page, limit],
        mutationFn: (negotiationId: string) => rejectNegotiation(negotiationId),
        onSuccess: (data, negotiationId, result, context) => {
            if (data.status === "success") {
                context.client.invalidateQueries({ queryKey: ["product-negotiations", productId, page, limit] });
                return data.data;
            }
            return null;
        },

    });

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
    if (isError || data.status !== "success") {
        return <div>Error loading negotiations.</div>;
    }
    if (data.data.length === 0) {
        return <div>No negotiations found.</div>;
    }

    const negotiations = data.data as NegotiationWithUserAndPagination;

    return (
        <div className="space-y-4">
            {negotiations.negotiations.map((negotiation) => (
                <NegotiationCard
                    key={negotiation.id}
                    negotiation={negotiation}
                    isOwner={isOwner}
                    onAccept={(id) => acceptMutation.mutate(id)}
                    onReject={(id) => rejectMutation.mutate(id)}
                />
            ))}
            {negotiations.pagination.totalPages > 1 && (
                <PaginationComponent
                    pageDetails={{
                        currentPage: negotiations.pagination.currentPage,
                        limit: negotiations.pagination.limit,
                        totalPages: negotiations.pagination.totalPages,
                        totalItems: negotiations.pagination.totalItems,
                    }}
                    onPageChange={(page) => setPage(page.toString())}
                />
            )}
        </div>
    );
}