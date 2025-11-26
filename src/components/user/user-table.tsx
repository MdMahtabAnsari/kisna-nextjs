'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { UserFilter } from '@/components/user/user-filter'
import { UserTableContent } from '@/components/user/user-table-content'
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { Role,UserStatus } from '@/generated/prisma/client'
import { useDebounceCallback } from 'usehooks-ts'
import { toast } from "sonner";
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { Loader } from "@/components/loader"
import { Plus } from 'lucide-react'
import { api } from '@/trpc/react'


export function UserTable() {
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState<UserStatus | 'ALL'>('ALL')
    const [roleFilter, setRoleFilter] = useState<Role | 'ALL'>('ALL')
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
    const [loadingActions, setLoadingActions] = useState<Record<string, 'approve' | 'block' | 'unblock'>>({})
    const [page, setPage] = useState<number>(1)
    const [limit,] = useState(10)
    const router = useRouter()

    const approveUserMutation = api.admin.user.approveUser.useMutation();
    const blockUserMutation = api.admin.user.blockUser.useMutation();
    const unblockUserMutation = api.admin.user.unblockUser.useMutation();


    const { data: users, isPending, error, refetch } = api.admin.user.filterUsers.useQuery({
        page: page.toString(),
        identifier: debouncedSearchTerm === '' ? undefined : debouncedSearchTerm,
        status: statusFilter === 'ALL' ? undefined : statusFilter,
        role: roleFilter === 'ALL' ? undefined : roleFilter,
        limit: limit.toString()
    },{
        staleTime: 0
    }
    )
    const onPageChange = useCallback((newPage: number) => {
        setPage(newPage)
    }, [])
    useEffect(() => {
        debounceSearch(searchTerm)
        setPage(1)
    }, [debounceSearch, searchTerm])

    const handleSearchChange = useCallback((value: string) => {
        setSearchTerm(value)
    }, [])

    const handleStatusChange = useCallback((value: UserStatus | 'ALL') => {
        setStatusFilter(value)
        setPage(1)
    }, [])

    const handleRoleChange = useCallback((value: Role | 'ALL') => {
        setRoleFilter(value)
        setPage(1)
    }, [])



    const handleApproveUser = async (userId: string) => {
        setLoadingActions((prev) => ({ ...prev, [userId]: 'approve' }))
        try {
            await approveUserMutation.mutateAsync(userId);
            toast.success('User approved successfully');
            refetch();
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to approve user';
            toast.error(message);
        } finally {
            setLoadingActions(prev => {
                const newState = { ...prev }
                delete newState[userId]
                return newState
            })
        }
    }

    const handleBlockUser = async (userId: string) => {
        setLoadingActions((prev) => ({ ...prev, [userId]: 'block' }))
        try {
            await blockUserMutation.mutateAsync(userId);
            toast.success('User blocked successfully');
            refetch();
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to block user';
            toast.error(message);
        } finally {
            setLoadingActions(prev => {
                const newState = { ...prev }
                delete newState[userId]
                return newState
            })
        }
    }

    const handleUnBlockUser = async (userId: string) => {
        setLoadingActions((prev) => ({ ...prev, [userId]: 'unblock' }))
        try {
            await unblockUserMutation.mutateAsync(userId);
            toast.success('User unblocked successfully');
            refetch();
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to unblock user';
            toast.error(message);
        } finally {
            setLoadingActions(prev => {
                const newState = { ...prev }
                delete newState[userId]
                return newState
            })
        }
    }


    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-medium">All Users ({users?.pagination?.totalItems || 0})</h2>
                        <Button onClick={() => router.push('/admin/users/new')} className="ml-4"><Plus className="h-4 w-4 mr-2" />
                            Add User</Button>
                    </div>
                </CardTitle>
                <CardDescription>
                    Manage and view all users in the system. You can filter by status, role, and search by identifier.

                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <UserFilter
                    searchTerm={searchTerm}
                    statusFilter={statusFilter}
                    onSearchTermChange={handleSearchChange}
                    onRoleFilterChange={handleRoleChange}
                    onStatusFilterChange={handleStatusChange}
                    roleFilter={roleFilter}
                />

                {isPending ? (
                    <Loader />
                ) : !users || users.users.length === 0 ? (
                    <EmptyState />
                ) : error ? (
                    <div className="text-red-500">Error: {error.message}</div>
                ) : (
                    <>
                        <UserTableContent
                            users={users.users}
                            onApproveUser={handleApproveUser}
                            onBlockUser={handleBlockUser}
                            onUnBlockUser={handleUnBlockUser}
                            loadingActions={loadingActions}
                        />

                        <PaginationComponent
                            pageDetails={users.pagination}
                            onPageChange={onPageChange}
                        />
                    </>
                )}
            </CardContent>
        </Card>
    )
}
