import { Media } from "@/components/media/media";
import { OrderRouterOutputs } from "@/server/api/routers/user/order";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ReactNode } from "react";

export interface StatusMediaModalProps {
    status: OrderRouterOutputs['getOrderById']['statuses'][number]['media']
    trigger: ReactNode;
}

export const StatusMediaModal = ({ status, trigger }: StatusMediaModalProps) => {
    return (
        <Dialog>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent className=" overflow-scroll scrollbar-hide">
                <DialogHeader>
                    <DialogTitle>Status Media</DialogTitle>
                    <DialogDescription>
                        View the media associated with this order status.
                    </DialogDescription>
                </DialogHeader>
                {status.map((mediaItem) => (
                    <AspectRatio key={mediaItem.id} ratio={16 / 9}>
                        <Media url={mediaItem.url} type={mediaItem.type} />
                    </AspectRatio>
                ))}
            </DialogContent>
        </Dialog>
    );
};