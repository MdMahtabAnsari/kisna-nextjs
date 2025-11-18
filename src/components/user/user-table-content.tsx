import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { UserRouterOutputs } from "@/server/api/routers/admin/user";
import { UserRow } from "@/components/user/user-row";

interface UserTableContentProps {
    users: UserRouterOutputs['filterUsers']['users'];
    onBlockUser: (userId: string) => void;
    onUnBlockUser: (userId: string) => void;
    onApproveUser: (userId: string) => void;
    loadingActions: Record<string, 'approve' | 'block' | 'unblock'>;
}

export const UserTableContent = ({
    users,
    onBlockUser,
    onUnBlockUser,
    onApproveUser,
    loadingActions
}: UserTableContentProps) => {
    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>User ID</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Created</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user) => (
                        <UserRow
                            key={user.id}
                            user={user}
                            onApproveUser={onApproveUser}
                            onBlockUser={onBlockUser}
                            onUnBlockUser={onUnBlockUser}
                            loadingAction={loadingActions[user.id] ? user.id : undefined}
                            actionType={loadingActions[user.id]}
                        />
                    ))}
                </TableBody>
            </Table>
        </div>
    );
};