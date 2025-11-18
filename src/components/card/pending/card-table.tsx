"use client";
import { useEffect, useCallback, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CardSearch } from "@/components/card/pending/card-search";
import { CardsTableContent } from "@/components/card/pending/card-table-content";
import { PaginationComponent } from "@/components/page/pagination";
import { useDebounceCallback } from "usehooks-ts";
import { Loader } from "@/components/loader";
import { EmptyState } from "@/components/card/empty-state";
import { toast } from "sonner";
import { usePendingCardStore } from "@/stores/pendind-card-modal";
import { PendingCardModal } from "@/components/card/pending/card-modal";
import { api } from "@/trpc/react";
import { CardRouterOutputs } from "@/server/api/routers/admin/card";

export function CardsTable() {
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
  const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
  const onOpen = usePendingCardStore((state) => state.onOpen)
  const [loadingActions, setLoadingActions] = useState<Record<string, 'approve' | 'reject'>>({})
  const [page, setPage] = useState<number>(1);
  const [limit,] = useState(10);


  const [cardModalData, setCardModalData] = useState<CardRouterOutputs['pendingCards']['cards'][number] | null>(null)

  const openDetails = useCallback((card: CardRouterOutputs['pendingCards']['cards'][number]) => {
    setCardModalData(card)
    onOpen()
  }, [onOpen])

  const { data, isPending, error, refetch } = api.admin.card.pendingCards.useQuery({
    identifier: debouncedSearchTerm === '' ? undefined : debouncedSearchTerm,
    page: page.toString(),
    limit: limit.toString()
  })

  const approveCardMutation = api.admin.card.approveCard.useMutation();
  const rejectCardMutation = api.admin.card.rejectCard.useMutation();

  useEffect(() => {
    debounceSearch(searchTerm)
    setPage(1)
  }, [debounceSearch, searchTerm])



  const onApprove = useCallback(async (cardId: string) => {
    setLoadingActions((prev) => ({ ...prev, [cardId]: 'approve' }));
    try {
      await approveCardMutation.mutateAsync(cardId);
      toast.success('Card approved successfully');
      refetch();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to approve card';
      toast.error(message);
    } finally {
      setLoadingActions((prev) => {
        const newState = { ...prev };
        delete newState[cardId];
        return newState;
      });
    }

  }, [approveCardMutation, refetch])

  const onReject = useCallback(async (cardId: string) => {
    setLoadingActions((prev) => ({ ...prev, [cardId]: 'reject' }));
    try {
      await rejectCardMutation.mutateAsync(cardId);
      toast.success('Card rejected successfully');
      refetch();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to reject card';
      toast.error(message);
    } finally {
      setLoadingActions((prev) => {
        const newState = { ...prev };
        delete newState[cardId];
        return newState;
      });
    }

  }, [refetch, rejectCardMutation])

  const onPageChange = useCallback((page: number) => {
    setPage(page)
  }, [])



  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Card Applications({data?.pagination.totalItems || 0})</CardTitle>
        <CardSearch searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      </CardHeader>
      <CardContent>
        {isPending ? (
          <Loader />
        ) : !data || data.cards.length === 0 ? (
          <EmptyState />
        ) : error ? (
          <div className="text-red-500">Error loading data</div>
        ) : (
          <>
            <CardsTableContent
              cards={data.cards}
              openDetails={openDetails}
              handleApproveCard={onApprove}
              handleRejectCard={onReject}
              loadingActions={loadingActions}
            />

            <PaginationComponent
              pageDetails={data.pagination}
              onPageChange={onPageChange}
            />
          </>
        )}
        {
          cardModalData && (
            <PendingCardModal
              card={cardModalData}
              onApprove={onApprove}
              onReject={onReject}
            />
          )
        }
      </CardContent>
    </Card>
  );
}
