import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'MarineSpareParts.com',
        short_name: 'MPS',
        description:
            'Shop premium marine spare parts, engine filters, fuel filters, and hydraulic components worldwide.',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#2e3b84',
        icons: [
            {
                src: '/favicon.ico',
                sizes: 'any',
                type: 'image/x-icon',
            },
            {
                src: '/icon-192.png',
                sizes: '192x192',
                type: 'image/png',
            },
            {
                src: '/icon-512.png',
                sizes: '512x512',
                type: 'image/png',
            },
        ],
    };
}
