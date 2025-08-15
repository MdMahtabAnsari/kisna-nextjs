'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { UserFilter } from '@/components/user/user-filter'
import { UserTableContent } from '@/components/user/user-table-content'
import { EmptyState } from '@/components/card/empty-state'
import { PaginationComponent } from '@/components/page/pagination'
import { getFilteredUsers, approveUser, blockUser, unblockUser } from '@/lib/api/user'
import { UserFilterWithPagination } from '@/lib/schema/api-response/user'
import { Role, UserStatus } from '@/lib/schema/auth'
import { useDebounceCallback } from 'usehooks-ts'
import { toast } from "sonner";
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { Loader } from "@/components/loader"
import { Plus } from 'lucide-react'


export function UserTable() {
    const [users, setUsers] = useState<UserFilterWithPagination | null>(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState<UserStatus | 'ALL'>('ALL')
    const [roleFilter, setRoleFilter] = useState<Role | 'ALL'>('ALL')
    const [loading, setLoading] = useState(true)
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
    const debounceSearch = useDebounceCallback(setDebouncedSearchTerm, 300)
    const [loadingActions, setLoadingActions] = useState<Record<string, 'approve' | 'block' | 'unblock'>>({})
    const router = useRouter()

    useEffect(() => {
        debounceSearch(searchTerm)
    }, [debounceSearch, searchTerm])

    const handleSearchChange = useCallback((value: string) => {
        setSearchTerm(value)
    }, [])

    const handleStatusChange = useCallback((value: UserStatus | 'ALL') => {
        setStatusFilter(value)
    }, [])

    const handleRoleChange = useCallback((value: Role | 'ALL') => {
        setRoleFilter(value)
    }, [])

    const fetchUsers = useCallback(async (page: number = 1) => {
        setLoading(true)
        const response = await getFilteredUsers({
            page: page.toString(),
            identifier: debouncedSearchTerm === '' ? undefined : debouncedSearchTerm,
            status: statusFilter === 'ALL' ? undefined : statusFilter,
            role: roleFilter === 'ALL' ? undefined : roleFilter,
            limit: users?.pagination?.limit ? users.pagination.limit.toString() : '10'
        })
        if (response.status === 'success') {
            setUsers(response.data)
        }
        else {
            toast.error(response.message || 'Failed to fetch users')
            if (response.statusCode === 404) {
                setUsers(prev => {
                    if (prev) {
                        return {
                            users: [],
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
        setLoading(false)

    }, [users?.pagination?.limit, debouncedSearchTerm, roleFilter, statusFilter])

    const handleApproveUser = useCallback(async (userId: string) => {
        setLoadingActions((prev) => ({ ...prev, [userId]: 'approve' }))
        const response = await approveUser({ id: userId })
        if (response.status === 'success') {
            toast.success(response.message || 'User approved successfully')


            fetchUsers(users?.pagination?.currentPage)
        } else {
            toast.error(response.message || 'Failed to approve user')

        }
        setLoadingActions(prev => {
            const newState = { ...prev }
            delete newState[userId]
            return newState
        })

    }, [fetchUsers, users?.pagination?.currentPage])

    const handleBlockUser = useCallback(async (userId: string) => {
        setLoadingActions((prev) => ({ ...prev, [userId]: 'block' }))
        const response = await blockUser({ id: userId })
        if (response.status === 'success') {
            toast.success(response.message || 'User blocked successfully')
            fetchUsers(users?.pagination?.currentPage)
        } else {
            toast.error(response.message || 'Failed to block user')

        }
        setLoadingActions(prev => {
            const newState = { ...prev }
            delete newState[userId]
            return newState
        })

    }, [fetchUsers, users?.pagination?.currentPage])

    const handleUnBlockUser = useCallback(async (userId: string) => {
        setLoadingActions((prev) => ({ ...prev, [userId]: 'unblock' }))
        const response = await unblockUser({ id: userId })
        if (response.status === 'success') {
            toast.success(response.message || 'User unblocked successfully')

            fetchUsers(users?.pagination?.currentPage)
        } else {

            toast.error(response.message || 'Failed to unblock user')

        }
        setLoadingActions(prev => {
            const newState = { ...prev }
            delete newState[userId]
            return newState
        })

    }, [fetchUsers, users?.pagination?.currentPage])

    const onPageChange = useCallback((page: number) => {
        fetchUsers(page)
    }, [fetchUsers])

    useEffect(() => {
        fetchUsers()
    }, [fetchUsers])

    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-medium">All Users ({users?.pagination?.totalItems || 0})</h2>
                        <Button onClick={() => router.push('/admin/users/create')} className="ml-4"><Plus className="h-4 w-4 mr-2" />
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

                {loading ? (
                    <Loader />
                ) : !users || users.users.length === 0 ? (
                    <EmptyState />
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
