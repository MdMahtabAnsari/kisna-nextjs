"use client";
import { useEffect, useCallback, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CardSearch } from "@/components/card/pending/card-search";
import { CardsTableContent } from "@/components/card/pending/card-table-content";
import { PaginationComponent } from "@/components/page/pagination";
import { useDebounceCallback } from "usehooks-ts";
import { CardPendingSchemaWithPagination } from "@/lib/schema/api-response/card";
import { Loader } from "@/components/loader";
import { EmptyState } from "@/components/card/empty-state";
import { getPendingCards, approveCard, rejectCard } from "@/lib/api/card";
import { toast } from "sonner";
import { usePendingCardStore } from "@/stores/pendind-card-modal";
import { PendingCardModal } from "@/components/card/pending/card-modal";

export function CardsTable() {
  const [cards, setCards] = useState<CardPendingSchemaWithPagination | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
  const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
  const onOpen = usePendingCardStore((state) => state.onOpen)
  const [loadingActions, setLoadingActions] = useState<Record<string, 'approve' | 'reject'>>({})

  const [cardModalData, setCardModalData] = useState<CardPendingSchemaWithPagination['cards'][number] | null>(null)

  const openDetails = useCallback((card: CardPendingSchemaWithPagination['cards'][number]) => {
    setCardModalData(card)
    onOpen()
  }, [onOpen])

  useEffect(() => {
    debounceSearch(searchTerm)
  }, [debounceSearch, searchTerm])


  const fetchCards = useCallback(async (page: number = 1) => {
    setLoading(true)
    const response = await getPendingCards({
      identifier: debouncedSearchTerm === '' ? undefined : debouncedSearchTerm,
      page: page.toString(),
      limit: '10'
    })
    if (response.status === 'success') {
      setCards(response.data)
    }
    else {
      toast.error(response.message || 'Failed to fetch cards')
      if (response.statusCode === 404) {
        setCards(prev => {
          if (prev) {
            return {
              cards: [],
              pagination: {
                ...prev.pagination,
                totalItems: 0
              }
            };
          }
          return null;
        });
      }
    }
    setLoading(false);

  }, [debouncedSearchTerm])

  const onApprove = useCallback(async (cardId: string) => {
    setLoadingActions((prev) => ({ ...prev, [cardId]: 'approve' }));
    const response = await approveCard({ id: cardId });
    if (response.status === 'success') {
      toast.success('Card approved successfully');
    } else {
      toast.error(response.message || 'Failed to approve card');
    }
    setLoadingActions((prev) => {
      const newState = { ...prev };
      delete newState[cardId];
      return newState;
    });
    fetchCards(cards?.pagination.currentPage);
  }, [fetchCards, cards?.pagination.currentPage])

  const onReject = useCallback(async (cardId: string) => {
    setLoadingActions((prev) => ({ ...prev, [cardId]: 'reject' }));
    const response = await rejectCard({ id: cardId });
    if (response.status === 'success') {
      toast.success('Card rejected successfully');

    } else {
      toast.error(response.message || 'Failed to reject card');
    }
    setLoadingActions((prev) => {
      const newState = { ...prev };
      delete newState[cardId];
      return newState;
    });
    fetchCards(cards?.pagination.currentPage);
  }, [fetchCards, cards?.pagination.currentPage])

  const onPageChange = useCallback((page: number) => {
    fetchCards(page)
  }, [fetchCards])


  useEffect(() => {
    fetchCards()
  }, [fetchCards])


  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Card Applications({cards?.pagination.totalItems || 0})</CardTitle>
        <CardSearch searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      </CardHeader>
      <CardContent>
        {loading ? (
          <Loader />
        ) : !cards || cards.cards.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <CardsTableContent
              cards={cards.cards}
              openDetails={openDetails}
              handleApproveCard={onApprove}
              handleRejectCard={onReject}
              loadingActions={loadingActions}
            />

            <PaginationComponent
              pageDetails={cards.pagination}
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
