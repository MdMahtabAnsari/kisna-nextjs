"use client";
import { ErrorBoundary } from "react-error-boundary";
import { ErrorFallback } from "@/components/error-fallback";
import { CldImage } from 'next-cloudinary';


interface Props {
    src: string;
    alt: string;
    width: number;
    height: number;
}

export function CardImage({ src, alt, width, height }: Props) {
    return (
        <ErrorBoundary FallbackComponent={ErrorFallback}>
            <CldImage
                src={src}
                alt={alt}
                width={width}
                height={height}
                className="rounded-md w-full h-full"
                crop="fit"
            />
        </ErrorBoundary>
    );
}