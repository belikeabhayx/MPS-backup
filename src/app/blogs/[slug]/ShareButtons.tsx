'use client';

import React from 'react';
import { Facebook, Linkedin, X } from 'lucide-react';

interface ShareButtonsProps {
    title: string;
    slug: string;
}

const ShareButtons: React.FC<ShareButtonsProps> = ({ title, slug }) => {
    const [currentUrl, setCurrentUrl] = React.useState('');

    React.useEffect(() => {
        if (typeof window !== 'undefined') {
            setCurrentUrl(window.location.href);
        }
    }, []);

    const handleShare = (platform: 'facebook' | 'linkedin' | 'x') => {
        if (!currentUrl) return;

        let shareUrl = '';
        const text = encodeURIComponent(title);
        const url = encodeURIComponent(currentUrl);

        switch (platform) {
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                break;
            case 'linkedin':
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
                break;
            case 'x':
                shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
                break;
        }

        window.open(shareUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="flex items-center gap-4 mt-16 pt-8 border-t border-gray-200">
            <span className="font-bold text-gray-900">Share:</span>
            <div className="flex gap-4">
                <button
                    onClick={() => handleShare('facebook')}
                    aria-label="Share on Facebook"
                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                >
                    <Facebook className="w-5 h-5 text-black" fill="currentColor" />
                </button>
                <button
                    onClick={() => handleShare('linkedin')}
                    aria-label="Share on LinkedIn"
                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                >
                    <Linkedin className="w-5 h-5 text-black" fill="currentColor" />
                </button>
                <button
                    onClick={() => handleShare('x')}
                    aria-label="Share on X"
                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                >
                    <X className="w-5 h-5 text-black" />
                </button>
            </div>
        </div>
    );
};

export default ShareButtons;
