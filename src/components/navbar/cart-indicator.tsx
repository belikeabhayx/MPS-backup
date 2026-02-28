"use client";

import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface CartIndicatorProps {
    className?: string;
    iconClassName?: string;
}

export default function CartIndicator({ className, iconClassName }: CartIndicatorProps) {
    const count = useCartStore((state) => state.count());
    const openCart = useCartStore((state) => state.openCart);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        setMounted(true);
    }, []);

    return (
        <button
            onClick={openCart}
            aria-label="Cart"
            className={cn("relative hover:text-blue-600 transition-colors", className)}
        >
            <ShoppingCart className={cn("h-5 w-5", iconClassName)} />
            {mounted && count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-xs text-white">
                    {count}
                </span>
            )}
        </button>
    );
}
