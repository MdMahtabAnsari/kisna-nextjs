import { Media } from "@/components/media/media";
import { OrderRouterOutputs } from "@/server/api/routers/user/order";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ReactNode } from "react";

export interface ProductMediaModalProps {
    media: OrderRouterOutputs['getOrderById']['productSnapshot']['media']
    trigger: ReactNode;
}

export const ProductMediaModal = ({ media, trigger }: ProductMediaModalProps) => {
    return (
        <Dialog>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Product Media</DialogTitle>
                    <DialogDescription>
                        View the media associated with this product.
                    </DialogDescription>
                </DialogHeader>
                {media.map((mediaItem) => (
                    <AspectRatio key={mediaItem.id} ratio={16 / 9}>
                        <Media url={mediaItem.url} type={mediaItem.type} />
                    </AspectRatio>
                ))}
            </DialogContent>
        </Dialog>
    );
};