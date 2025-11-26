import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"
import 'next-cloudinary/dist/cld-video-player.css';
import { ProductMedia } from "@/generated/prisma/client";
import { Card, CardContent } from "@/components/ui/card"
import Autoplay from "embla-carousel-autoplay"
import { useRef } from "react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Media } from "@/components/media/media";

export interface MediaCarouselProps {
    media: ProductMedia[];
    className?: string;
}

export const MediaCarousel = ({ media, className }: MediaCarouselProps) => {
    const plugin = useRef(
        Autoplay({ delay: 2000, stopOnInteraction: true })
    )
    if (media.length === 0) {
        return null; // No media to display
    }

    return (
        <Carousel
            plugins={[plugin.current]}
            className={cn("rounded-md", className)}
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
        >
            <CarouselContent>
                {media.map((item, index) => (
                    <CarouselItem key={index}>
                        <div className="p-1">
                            <Card className="border-none shadow-none">
                                <CardContent className="flex aspect-square items-center justify-center p-6">
                                    <AspectRatio ratio={1 / 1} className="w-full h-full">
                                    <Media
                                        url={item.url}
                                        type={item.type}
                                        key={item.id}
                                    />
                                    </AspectRatio>
                                </CardContent>
                            </Card>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    );
};
