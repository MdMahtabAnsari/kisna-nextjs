'use client';
import { TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Role,UserStatus } from "@/generated/prisma/client";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { UserRouterOutputs } from "@/server/api/routers/admin/user";


interface UserRowProps {
    user: UserRouterOutputs['filterUsers']['users'][number];
    onApproveUser: (userId: string) => void;
    onBlockUser: (userId: string) => void;
    onUnBlockUser: (userId: string) => void;
    loadingAction?: string;
    actionType?: 'approve' | 'block' | 'unblock';
}

export const UserRow = ({
    user,
    onApproveUser,
    onBlockUser,
    onUnBlockUser,
    loadingAction,
    actionType
}: UserRowProps) => {
    // Only show loading if this specific user is being processed
    const isThisUserLoading = loadingAction === user.id;

    const getStatusBadge = (status: UserStatus) => {
        switch (status) {
            case 'APPROVED':
                return <Badge variant="default" className="bg-green-500">Approved</Badge>
            case 'PENDING':
                return <Badge variant="secondary">Pending</Badge>
            case 'BLOCKED':
                return <Badge variant="destructive">Blocked</Badge>
            default:
                return <Badge variant="outline">{status}</Badge>
        }
    }

    const getRoleBadge = (role: Role) => {
        const colors = {
            ADMIN: 'bg-purple-500',
            SHOP_OWNER: 'bg-blue-500',
            USER: 'bg-gray-500'
        }
        return <Badge className={colors[role]}>{role.replace('_', ' ')}</Badge>
    }

    return (
        <TableRow key={user.id}>
            <TableCell className="font-medium">{user.name}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>{user.userId}</TableCell>
            <TableCell>{getRoleBadge(user.role)}</TableCell>
            <TableCell>{getStatusBadge(user.status)}</TableCell>
            <TableCell>{new Date(user.createdAt).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                formatMatcher: 'best fit'
            })}</TableCell>
            <TableCell>
                <div className="flex space-x-2">
                    {user.status === 'PENDING' && (
                        <>
                            <Button
                                size="sm"
                                className="cursor-pointer"
                                onClick={() => onApproveUser(user.id)}
                                disabled={isThisUserLoading}
                            >
                                {isThisUserLoading && actionType === 'approve' ? (
                                    <>
                                        <Loader2 className=" h-4 w-4 animate-spin" />
                                    </>
                                ) : (
                                    'Approve'
                                )}
                            </Button>
                            <Button
                                size="sm"
                                variant="destructive"
                                className="cursor-pointer"
                                onClick={() => onBlockUser(user.id)}
                                disabled={isThisUserLoading}
                            >
                                {isThisUserLoading && actionType === 'block' ? (
                                    <>
                                        <Loader2 className=" h-4 w-4 animate-spin" />
                                    </>
                                ) : (
                                    'Block'
                                )}
                            </Button>
                        </>
                    )}
                    {user.status === 'APPROVED' && (
                        <Button
                            size="sm"
                            variant="destructive"
                            className="cursor-pointer"
                            onClick={() => onBlockUser(user.id)}
                            disabled={isThisUserLoading}
                        >
                            {isThisUserLoading && actionType === 'block' ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                </>
                            ) : (
                                'Block'
                            )}
                        </Button>
                    )}
                    {user.status === 'BLOCKED' && (
                        <Button
                            size="sm"
                            className="cursor-pointer"
                            onClick={() => onUnBlockUser(user.id)}
                            disabled={isThisUserLoading}
                        >
                            {isThisUserLoading && actionType === 'unblock' ? (
                                <>
                                    <Loader2 className=" h-4 w-4 animate-spin" />
                                </>
                            ) : (
                                'Unblock'
                            )}
                        </Button>
                    )}
                </div>
            </TableCell>
        </TableRow>
    );
};