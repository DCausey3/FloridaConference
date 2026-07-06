'use client';
import { useEffect } from "react";

import { usePathname } from "next/navigation";

declare global {
    interface Window {
        gtag: (...args: any[]) => void;
    }
}

export const AnalyticsTracker = () => {
    const pathname = usePathname();

    useEffect(() => {
        if (window.gtag) {
            window.gtag("config", "G-QVSM6PRK01", {
                page_path: pathname,
            });
        }
    }, [pathname]);

    return null;
};
