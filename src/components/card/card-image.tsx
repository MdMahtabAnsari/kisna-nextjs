"use client";
import { ErrorBoundary } from "react-error-boundary";
import { ErrorFallback } from "@/components/error-fallback";
import Image from "next/image";


interface Props {
    src: string;
    alt: string;
    width: number;
    height: number;
}

export function CardImage({ src, alt, width, height }: Props) {
    return (
        <ErrorBoundary FallbackComponent={ErrorFallback}>
            <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
            />
        </ErrorBoundary>
    );
}