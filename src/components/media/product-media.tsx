"use client";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Video from "yet-another-react-lightbox/plugins/video";
import { ProductMedia } from "@/generated/prisma/client";
import Inline from "yet-another-react-lightbox/plugins/inline";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Download from "yet-another-react-lightbox/plugins/download";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import "yet-another-react-lightbox/plugins/counter.css"
// import { ImageZoom } from '@/components/ui/shadcn-io/image-zoom';
// import { CldImage } from 'next-cloudinary';
// import { CldVideoPlayer } from 'next-cloudinary';

interface ProductMediaProps {
    media: ProductMedia[];
    className?: string;
}

export const ProductMediaComponent = ({ media, className }: ProductMediaProps) => {
    if (media.length === 0) {
        return null; // No media to display
    }

    return (
        <div className={`w-full ${className} h-96 flex items-center justify-center`}>
            <Lightbox
                plugins={[Video, Inline, Zoom, Counter, Download, Fullscreen, Slideshow]}
                slides={media.map((item) =>
                    item.type === 'IMAGE'
                        ? {
                            type: "image",
                            src: item.url,
                            downloadUrl: item.url,
                        }
                        : {
                            type: "video",
                            sources: [{ src: item.url, type: "video/mp4" }],
                            downloadUrl: item.url,
                        }
                )}
                inline={{
                    style: {
                        width: "100%",
                        height: "100%",
                        maxWidth: "100%",
                        maxHeight: "100%",
                        aspectRatio: "3/2",
                        overflow: "hidden",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto"
                    },
                }}
                zoom={{ maxZoomPixelRatio: 5 }}
                slideshow={{
                    autoplay: true, delay: 3000,
                }}
            />
        </div>
    );
};