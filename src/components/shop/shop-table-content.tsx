import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { ShopFilterSchema } from "@/lib/schema/api-response/shop";
import { ShopRow } from "@/components/shop/shop-row";
import { ShopRouterOutputs } from "@/server/api/routers/admin/shop";

interface ShopTableContentProps {
    shops: ShopRouterOutputs['filterShops']['shops'];
    onCloseShop: (shopId: string) => void;
    loadingActions: Record<string, 'running' | 'close'>;
    onOpenShop: (shopId: string) => void;
}

export const ShopTableContent = ({
    shops,
    onCloseShop,
    loadingActions,
    onOpenShop
}: ShopTableContentProps) => {
    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Shop Name</TableHead>
                        <TableHead className="w-48">Address</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Owner Name</TableHead>
                        <TableHead>Owner ID</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Created</TableHead>
                        <TableHead className="w-32">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {shops.map((shop) => (
                        <ShopRow
                            key={shop.id}
                            shop={shop}
                            onCloseShop={onCloseShop}
                            loadingAction={loadingActions[shop.id] ? shop.id : undefined}
                            actionType={loadingActions[shop.id]}
                            onOpenShop={onOpenShop}
                        />
                    ))}
                </TableBody>
            </Table>
        </div>
    );
};