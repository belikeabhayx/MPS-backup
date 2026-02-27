'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useState, useEffect } from 'react';

export default function Providers({ children }: { children: ReactNode }) {
    const [queryClient] = useState(() => new QueryClient({
        defaultOptions: {
            queries: {
                // Defer non-critical data fetching
                staleTime: 60 * 1000,
                refetchOnWindowFocus: false,
            },
        },
    }));

    // Defer non-critical work to reduce TBT
    useEffect(() => {
        if ('requestIdleCallback' in window) {
            requestIdleCallback(() => {
                // Preload heavy components after initial render
                const preloadComponents = async () => {
                    // These will be loaded when browser is idle
                    await import('@/components/featuredProduct/featuredProduct');
                };
                preloadComponents();
            }, { timeout: 2000 });
        }
    }, []);

    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
}
