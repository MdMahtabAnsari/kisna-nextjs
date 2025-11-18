"use client";
import { useEffect,ReactNode,useState } from "react";
import { TooltipProvider } from "@/components/ui/tooltip"


export function TiptapProvider({ children }: { children:ReactNode }) {
    const [isMounted, setIsMounted] = useState(false);
    useEffect(() => {
        setIsMounted(true);
    }, []);
    if (!isMounted) {
        return null;
    }
    return <TooltipProvider>{children}</TooltipProvider>;
}