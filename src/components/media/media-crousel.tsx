import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"
import { CldImage } from 'next-cloudinary';
import { CldVideoPlayer } from 'next-cloudinary';
import 'next-cloudinary/dist/cld-video-player.css';
import { ProductMedia } from "../../../generated/prisma";
import { ImageZoom } from '@/components/ui/shadcn-io/image-zoom';
import { Card, CardContent } from "@/components/ui/card"
import Autoplay from "embla-carousel-autoplay"
import { useRef } from "react";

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
                                    {item.type === 'IMAGE' ? (
                                        <ImageZoom>
                                            <CldImage
                                                src={item.url}
                                                alt={`Product Image ${index + 1}`}
                                                width={500}
                                                height={500}
                                                className={cn("h-32 w-auto object-contain", className)}
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                priority={index === 0} // Prioritize the first image
                                            />
                                        </ImageZoom>
                                    ) : (
                                        <CldVideoPlayer
                                            src={item.url}
                                            controls
                                            className={cn("h-32 w-auto object-contain", className)}
                                        />
                                    )}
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
