"use client";

/**
 * Calculate hours and minutes remaining until 16:00 Amsterdam time.
 * Every day is treated as a shipping day.
 */
function getHoursUntilSixteenAmsterdam() {
    try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: 'Europe/Amsterdam',
            hour: 'numeric',
            minute: 'numeric',
            second: 'numeric',
            hour12: false,
            year: 'numeric',
            month: 'numeric',
            day: 'numeric',
        });
        const parts = formatter.formatToParts(now);
        const getPart = (type: string) => parts.find(p => p.type === type)?.value || '';
        const ams = {
            year: parseInt(getPart('year')),
            month: parseInt(getPart('month')) - 1,
            day: parseInt(getPart('day')),
            hour: parseInt(getPart('hour')),
            minute: parseInt(getPart('minute')),
            second: parseInt(getPart('second')),
        };
        const amsNow = new Date(ams.year, ams.month, ams.day, ams.hour, ams.minute, ams.second);
        let targetDate = new Date(ams.year, ams.month, ams.day, 16, 0, 0);
        if (ams.hour >= 16) {
            targetDate.setDate(targetDate.getDate() + 1);
        }
        const diffMs = targetDate.getTime() - amsNow.getTime();
        const totalMinutesRemaining = Math.floor(diffMs / (1000 * 60));
        const hoursRemaining = Math.floor(totalMinutesRemaining / 60);
        const minutesRemaining = totalMinutesRemaining % 60;
        return { hoursRemaining, minutesRemaining, shouldShowHours: hoursRemaining > 0 || minutesRemaining > 0 };
    } catch {
        return { hoursRemaining: 0, minutesRemaining: 0, shouldShowHours: false };
    }
}

import Image from "next/image";
import Link from "next/link";
import { Trash2, Minus, Plus, ShoppingCart, Loader2 } from "lucide-react";
import { SanitizedHTML } from "@/components/common/SanitizedHTML";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { useCartStore } from "@/store/useCartStore";
import { useEffect, useState, useRef, useCallback } from "react";
import { useParams, usePathname } from "next/navigation";
import { toast } from "sonner";
import { Input } from "../ui/input";
import {
  fetchLiveCartAction,
  applyCouponAction,
  fetchProductsAction,
  fetchFreeShippingThreshold,
} from "@/lib/actions";

interface Dictionary {
  cart?: {
    myCart?: string;
    empty?: string;
    emptyDescription?: string;
    startShopping?: string;
    subtotal?: string;
    vat?: string;
    total?: string;
    viewCart?: string;
    checkout?: string;
    deliveryIn?: string;
    freeShipping?: string;
    spendMore?: string;
    stockLimit?: string;
    shipping?: string;
    discount?: string;
    fees?: string;
    calculating?: string;
    youMayAlsoLike?: string;
    enterCouponCode?: string;
    apply?: string;
    outOfStock?: string;
    addedToCart?: string;
    cartSessionNotReady?: string;
    couponApplied?: string;
    invalidCoupon?: string;
    shipsIn7Days?: string;
    shipsIn2to3Days?: string;
    shipsToday?: string;
    shipsTomorrow?: string;
    shipsMonday?: string;
  };
  product?: {
    shipsWithin?: string;
    shipsToday?: string;
    shipsTomorrow?: string;
    shipsMonday?: string;
    shipsInDays?: string;
    shippingDestination?: string;
    hour?: string;
    hours?: string;
    minute?: string;
    minutes?: string;
    and?: string;
    outOfStock?: string;
  };
}

interface CartTotals {
  total_items: string;
  total_tax: string;
  total_discount: string;
  total_price: string;
  total_shipping: string;
  total_fees: string;
  currency_minor_unit: number;
}

interface CartData {
  totals: CartTotals;
}

interface Product {
  id: string | number;
  title: string;
  name?: string;
  price: string | number;
  image?: string;
  images?: string[];
  slug: string;
  stockQuantity?: number | null;
  stockStatus?: string;
  availability?: string;
}

export default function CartSheet() {
  const { items, updateQuantity, removeFromCart, isOpen, closeCart } =
    useCartStore();
  const [isMounted, setIsMounted] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const params = useParams();
  const pathname = usePathname();
  // Derive locale from the pathname so this component re-renders (and reloads
  // the dictionary) whenever the WPML language switcher navigates to a new locale.
  const lang = (pathname?.split("/")[1] as string) || (params?.locale as string) || "en";
  const [dict, setDict] = useState<Dictionary>({});

  const [apiCartData, setApiCartData] = useState<CartData | null>(null);
  const [cartToken, setCartToken] = useState<string>("");
  const [nonce, setNonce] = useState<string>("");
  const [isCartLoading, setIsCartLoading] = useState(false);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);
  const [upsellProducts, setUpsellProducts] = useState<Product[]>([]);
  const [localizedTitles, setLocalizedTitles] = useState<Record<string, string>>({});
  const lastUpsellLang = useRef<string>("");

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  const lastSyncRef = useRef<string>("");

  // Refs to store current token/nonce for the loadApiCart callback
  // to avoid it depending on them and causing re-render loops
  const cartTokenRef = useRef<string>("");
  const nonceRef = useRef<string>("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedToken = localStorage.getItem("wc_cart_token") || "";
      setCartToken(storedToken);
      cartTokenRef.current = storedToken;
    }
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY === 0) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [isOpen, isMounted]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeftState(scrollContainerRef.current.scrollLeft);
  };
  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollContainerRef.current.scrollLeft = scrollLeftState - walk;
  };

  useEffect(() => {
    import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
  }, [lang]);

  const t = dict?.cart;

  const [freeShippingThreshold, setFreeShippingThreshold] = useState<
    number | null
  >(null);

  useEffect(() => {
    setIsMounted(true);
    fetchFreeShippingThreshold().then(setFreeShippingThreshold);
  }, []);

  const loadApiCart = useCallback(
    async (tokenOverride?: string) => {
      // Prevent redundant syncs if items haven't changed since last successful sync
      const currentItemsStr = JSON.stringify(items);
      if (currentItemsStr === lastSyncRef.current && !tokenOverride) {
        return;
      }

      setIsCartLoading(true);
      try {
        const effectiveToken = tokenOverride || cartTokenRef.current;
        const res = await fetchLiveCartAction(
          items,
          effectiveToken || undefined,
        );
        if (res.success && res.data) {
          lastSyncRef.current = currentItemsStr;
          const newToken = res.cartToken || "";
          if (newToken && newToken !== cartTokenRef.current) {
            setCartToken(newToken);
            cartTokenRef.current = newToken;
            localStorage.setItem("wc_cart_token", newToken);
          }
          if (res.nonce && res.nonce !== nonceRef.current) {
            setNonce(res.nonce);
            nonceRef.current = res.nonce;
          }
          setApiCartData(res.data as unknown as CartData);
        }
      } finally {
        setIsCartLoading(false);
      }
    },
    [items],
  ); // Only depend on items, not cartToken or nonce

  useEffect(() => {
    if (isMounted && isOpen && items.length > 0) {
      const timer = setTimeout(() => {
        loadApiCart();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isMounted, isOpen, items, loadApiCart]);

  useEffect(() => {
    async function loadUpsell() {
      // Reload when the language changes
      if (upsellProducts.length > 0 && lastUpsellLang.current === lang) return;

      try {
        const res = await fetchProductsAction(
          "",
          1,
          4,
          undefined,
          undefined,
          undefined,
          undefined,
          "popularity",
          "desc",
          lang,
        );
        if (res?.products && res.products.length > 0) {
          setUpsellProducts(res.products);
          lastUpsellLang.current = lang;
        }
      } catch (e) {
        console.error(e);
      }
    }
    if (isOpen) {
      loadUpsell();
    }
  }, [lang, isOpen, upsellProducts.length]);

  // Fetch localized product titles via the existing /api/translated-product-slug route.
  // This uses WPML's `translations` field — the correct way to resolve per-language product names.
  // We store items keyed by item.id so the render doesn't need to change.
  useEffect(() => {
    if (!items.length) {
      setLocalizedTitles({});
      return;
    }
    // Skip if already on the same language (lang === fromLang defaults to 'en' in the route,
    // so we always call it and let the route return the original title when lang === 'en').
    Promise.all(
      items.map(async (item) => {
        try {
          const res = await fetch(
            `/api/translated-product-slug?slug=${encodeURIComponent(item.slug)}&lang=${lang}`
          );
          if (res.ok) {
            const data: { slug?: string; title?: string | null } = await res.json();
            if (data.title) return [item.id, data.title] as [string, string];
          }
        } catch {
          // silently fall back to stored title
        }
        return [item.id, item.title] as [string, string];
      })
    ).then((entries) => {
      const map: Record<string, string> = {};
      for (const [id, title] of entries) {
        if (title) map[id] = title;
      }
      setLocalizedTitles(map);
    });
  }, [lang, items]);


  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    if (!cartTokenRef.current || !nonceRef.current) {
      setCouponError(t?.cartSessionNotReady || "Cart session not ready. Please wait.");
      return;
    }
    setCouponLoading(true);
    setCouponError(null);
    setCouponSuccess(null);
    const res = await applyCouponAction(
      couponCode.trim(),
      cartTokenRef.current,
      nonceRef.current,
      lang,
    );
    if (res.success) {
      setCouponSuccess(
        (t?.couponApplied || 'Coupon "{code}" applied!').replace("{code}", couponCode.trim())
      );
      setCouponCode("");
      if (res.cartToken) {
        setCartToken(res.cartToken);
        cartTokenRef.current = res.cartToken;
        localStorage.setItem("wc_cart_token", res.cartToken);
      }
      if (res.nonce) {
        setNonce(res.nonce);
        nonceRef.current = res.nonce;
      }
      await loadApiCart(res.cartToken);
    } else {
      setCouponError(res.error || t?.invalidCoupon || "Invalid coupon code.");
    }
    setCouponLoading(false);
  };

  const getShippingMessage = useCallback(
    (item: any) => {
      if (!isMounted) return t?.shipsIn7Days || "Delivers in 7 days";

      const p = dict?.product;
      const WC_UNLIMITED_SENTINEL = 9999;
      const availabilityStr: string = item.availability || '';
      const isOutOfStock =
        item.stockStatus === 'outofstock' || availabilityStr === 'Out of Stock';

      const productAllowsBackorder = availabilityStr.includes('Available on backorder');

      // Parse physical stock count from the availability string
      // e.g. "Available on backorder | 1 in stock (can be backordered)"
      const stockInAvailabilityStr = availabilityStr.match(/(\d+)\s+in\s+stock/i);
      const parsedPhysicalStock = stockInAvailabilityStr ? parseInt(stockInAvailabilityStr[1], 10) : null;
      const physicalStockCount =
        parsedPhysicalStock != null
          ? parsedPhysicalStock
          : (item.stockQuantity != null &&
             item.stockQuantity > 0 &&
             item.stockQuantity < WC_UNLIMITED_SENTINEL
              ? item.stockQuantity
              : null);
      const hasRealPhysicalStock = physicalStockCount != null && physicalStockCount > 0;

      // Pure backorder: no real physical stock
      const isBackorderOnly = productAllowsBackorder && !hasRealPhysicalStock;
      // Mixed: has real physical stock but also allows backorder
      const isMixed = !isOutOfStock && productAllowsBackorder && hasRealPhysicalStock;
      // For mixed: does selected quantity exceed real stock?
      const exceedsStock = isMixed && item.quantity > (physicalStockCount ?? 0);
      const showBackorderMsg = isBackorderOnly || exceedsStock;

      const countries = p?.shippingDestination || "Benelux and most EU destinations";

      if (isOutOfStock) {
        return p?.outOfStock || t?.outOfStock || "Out of Stock";
      }

      if (showBackorderMsg) {
        return p?.shipsInDays || t?.shipsIn2to3Days || "Ships in 2-3 working days";
      }

      // In-stock path: direct Amsterdam hour check → before 16:00 = Ships Today, after = Ships Tomorrow
      const now = new Date();
      const amsterdamTime = new Date(now.toLocaleString("en-US", { timeZone: "Europe/Amsterdam" }));
      const currentHour = amsterdamTime.getHours();
      const currentMinutes = amsterdamTime.getMinutes();
      const currentTimeInMinutes = currentHour * 60 + currentMinutes;
      const cutoffTimeInMinutes = 16 * 60; // 16:00 in minutes

      const currentDayStr = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Amsterdam", weekday: "long" }).format(now);
      const isPastCutoff = currentTimeInMinutes >= cutoffTimeInMinutes;

      if ((currentDayStr === "Friday" && isPastCutoff) || currentDayStr === "Saturday" || currentDayStr === "Sunday") {
        return (p?.shipsMonday || t?.shipsMonday || "Ships on Monday").replace('{countries}', countries);
      }

      if (isPastCutoff) {
        return (p?.shipsTomorrow || t?.shipsTomorrow || "Ships Tomorrow ({countries}).")
          .replace('{countries}', countries);
      }

      return (p?.shipsToday || t?.shipsToday || "Ships Today if ordered before 16:00 ({countries}).")
        .replace('{countries}', countries);
    },
    [isMounted, t, dict],
  );

  const baseSubtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const minorUnit = apiCartData?.totals?.currency_minor_unit ?? 2;

  const formatPrice = (amountStr: string | undefined, defaultVal: number) => {
    if (!apiCartData || amountStr === undefined) return defaultVal;
    return parseInt(amountStr, 10) / 10 ** minorUnit;
  };

  const subtotal = formatPrice(apiCartData?.totals?.total_items, baseSubtotal);
  const calculatedVat = formatPrice(
    apiCartData?.totals?.total_tax,
    baseSubtotal - baseSubtotal / 1.21,
  );
  const discount = formatPrice(apiCartData?.totals?.total_discount, 0);
  const total = formatPrice(apiCartData?.totals?.total_price, baseSubtotal);
  const shippingTotal = formatPrice(apiCartData?.totals?.total_shipping, 0);
  const fees = formatPrice(apiCartData?.totals?.total_fees, 0);

  const cartTotalForShipping = formatPrice(
    apiCartData?.totals?.total_items,
    baseSubtotal,
  );

  const remainingForFreeShipping =
    freeShippingThreshold !== null
      ? Math.max(0, freeShippingThreshold - cartTotalForShipping)
      : 0;

  if (!isMounted) return null;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="w-full sm:max-w-md flex flex-col h-full p-0 gap-0 border-l border-slate-200 shadow-2xl z-90">
        {/* Header */}
        <SheetHeader className="px-6 py-5 border-b border-slate-100 flex flex-row items-center justify-between space-y-0">
          <SheetTitle className="font-serif text-3xl font-normal text-slate-900">
            {t?.myCart || "My Cart"}
          </SheetTitle>
          {/* Close button is handled by Sheet primitive but we can add a custom one if needed or rely on default X */}
        </SheetHeader>

        {/* Free Shipping Banner */}
        {freeShippingThreshold !== null && (
          <div className="bg-[#2e3b84] px-6 py-3 text-white text-center flex justify-center items-center text-sm font-medium">
            {remainingForFreeShipping > 0 ? (
              <span className="leading-snug text-center">
                {(() => {
                  const amount = `€${remainingForFreeShipping.toLocaleString(
                    lang === "nl" ? "nl-NL" : "en-US",
                    { minimumFractionDigits: 2, maximumFractionDigits: 2 },
                  )}`;
                  const text =
                    t?.spendMore || "Spend {amount} to unlock free shipping";
                  const parts = text.split("{amount}");
                  const part0 = parts[0];
                  const part1 = parts[1];
                  return (
                    <>
                      <SanitizedHTML tag="span" content={part0} />
                      <strong>{amount}</strong>
                      <SanitizedHTML tag="span" content={part1} />
                    </>
                  );
                })()}
              </span>
            ) : (
              <SanitizedHTML
                tag="span"
                className="leading-snug text-center"
                content={t?.freeShipping || "<strong>You have unlocked free shipping!</strong>"}
              />
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto scrollbar-minimal">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 p-6">
              <div className="bg-slate-50 p-6 rounded-full">
                <ShoppingCart className="w-10 h-10 text-slate-300" />
              </div>
              <div className="space-y-1">
                <p className="font-medium text-slate-900">
                  {t?.empty || "Your cart is empty"}
                </p>
                <p className="text-sm text-slate-500">
                  {t?.emptyDescription ||
                    "Looks like you haven't added anything yet."}
                </p>
              </div>
              <SheetClose asChild>
                <Button variant="outline" onClick={closeCart} className="mt-4">
                  {t?.startShopping || "Start Shopping"}
                </Button>
              </SheetClose>
            </div>
          ) : (
            <div className="p-6 space-y-8">
              {/* Cart Items */}
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 relative group">
                    {/* Remove Button - Absolute top right or aligned */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="absolute top-0 right-0 text-slate-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>

                    {/* Image */}
                    <div className="relative w-20 h-20 shrink-0 border border-[#0000001A] rounded-[8px] bg-white p-2">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-contain rounded-[8px]"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 pr-6">
                      {" "}
                      {/* Padding right for delete button */}
                      <div className="mb-1">
                        <SanitizedHTML
                          tag="h4"
                          className="font-serif text-[15px] text-slate-900 leading-tight mb-1"
                          content={localizedTitles[item.id] || item.title}
                        />
                        <div className="text-lg font-medium text-slate-700">
                          €{item.price.toFixed(2)}
                        </div>
                        <p className="text-xs text-slate-400 mt-1">
                          {getShippingMessage(item)}
                        </p>
                      </div>
                      {/* Quantity Control */}
                      <div className="flex items-center mt-3">
                        <div className="flex items-center border border-slate-200 rounded-[8px] text-sm px-1">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="px-2 py-1 text-slate-500 hover:text-slate-900 disabled:opacity-30"
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="min-w-[20px] text-center font-medium text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => {
                              // Only check stock limit if stockQuantity > 0 (not for backorder products)
                              if (
                                item.stockQuantity !== null &&
                                item.stockQuantity > 0 &&
                                item.quantity >= item.stockQuantity
                              ) {
                                const errorMsg =
                                  t?.stockLimit?.replace(
                                    "{maxStock}",
                                    item.stockQuantity.toString(),
                                  ) ||
                                  `You cannot add more than ${item.stockQuantity} items to your cart.`;
                                toast.error(errorMsg);
                                return;
                              }
                              updateQuantity(item.id, item.quantity + 1);
                            }}
                            className="px-2 py-1 text-slate-500 hover:text-slate-900"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Upsell Section */}
              <div className="pt-4">
                <h3 className="font-medium text-slate-900 mb-4 font-satoshi text-[18px]">
                  {t?.youMayAlsoLike || "You may also like"}
                </h3>
                <div
                  ref={scrollContainerRef}
                  className={`flex gap-3 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
                  onMouseDown={handleMouseDown}
                  onMouseLeave={handleMouseLeave}
                  onMouseUp={handleMouseUp}
                  onMouseMove={handleMouseMove}
                >
                  {upsellProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex flex-col gap-2 shrink-0 min-w-[120px] w-[120px] group cursor-pointer"
                    >
                      <div className="relative bg-[#F4F4F5] border border-slate-200 rounded-[10px] flex items-center justify-center overflow-hidden transition-all group-hover:border-[#2e3b84]">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            // Check if product is truly out of stock (not on backorder)
                            const isProductOutOfStock =
                              product.stockStatus === 'outofstock' ||
                              product.availability === 'Out of Stock';
                            const p = {
                              id: product.id.toString(),
                              title: product.title || product.name || "",
                              price: parseFloat(product.price.toString()),
                              image:
                                product.image ||
                                (product.images && product.images.length > 0
                                  ? product.images[0]
                                  : "/placeholder.png"),
                              slug: product.slug,
                              stockQuantity: product.stockQuantity ?? null,
                              isOutOfStock: isProductOutOfStock,
                            };
                            if (isProductOutOfStock) {
                              toast.error(t?.outOfStock || "Product is out of stock.");
                              return;
                            }
                            useCartStore.getState().addToCart(p);
                            toast.success(t?.addedToCart || "Added to cart");
                          }}
                          className="absolute top-[5px] left-[78px] bg-[#2e3b84] text-white w-[36px] h-[36px] flex items-center justify-center rounded-bl-[10px] z-10 transition-colors hover:bg-[#232d66] rounded-[8px] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Plus size={16} />
                        </button>
                        <div className="relative p-3 flex items-center justify-center h-[120px] w-[120px] rounded-[8px]">
                          <Image
                            src={
                              product.image ||
                              (product.images && product.images.length > 0
                                ? product.images[0]
                                : "/placeholder.png")
                            }
                            alt={product.title}
                            fill
                            draggable={false}
                            className="object-contain mix-blend-multiply drop-shadow-sm pointer-events-none"
                          />
                        </div>
                      </div>
                      <div>
                        <p className="text-[11px] leading-[1.3] text-slate-800 font-medium line-clamp-2">
                          {localizedTitles[String(product.id)] || product.title}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coupon Section */}
              <div className="bg-[#F7F8FB] p-4 rounded-[8px] flex flex-col justify-center items-start gap-2 w-full min-h-[61px]">
                <div className="flex w-full gap-2">
                  <Input
                    placeholder={t?.enterCouponCode || "Enter coupon code"}
                    className="bg-white border-dashed border border-black/5 h-9 text-sm rounded-[8px] flex-1"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleApplyCoupon();
                      }
                    }}
                  />
                  <Button
                    onClick={handleApplyCoupon}
                    disabled={couponLoading || !couponCode.trim()}
                    className="bg-[#2e3b84] hover:bg-[#232d66] h-9 text-xs px-4 rounded-[8px] w-[70px]"
                  >
                    {couponLoading ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      t?.apply || "Apply"
                    )}
                  </Button>
                </div>
                {couponError && (
                  <p className="text-red-500 text-[11px] leading-tight m-0">
                    {couponError}
                  </p>
                )}
                {couponSuccess && (
                  <p className="text-green-600 text-[11px] leading-tight m-0">
                    {couponSuccess}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="border-t border-slate-100 p-6 bg-slate-50/30 space-y-3 relative overflow-hidden">
            {isCartLoading && (
              <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-20 flex items-center justify-center transition-all duration-300">
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="w-8 h-8 animate-spin text-[#2e3b84]" />
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#2e3b84]">
                    {t?.calculating || "Calculating..."}
                  </span>
                </div>
              </div>
            )}
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium text-slate-900">
                {t?.subtotal || "Subtotal"}
              </span>
              <span className="font-medium text-slate-700">
                €{subtotal.toFixed(2)}
              </span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between items-center text-sm text-green-600">
                <span className="font-medium">{t?.discount || "Discount"}</span>
                <span className="font-medium">-€{discount.toFixed(2)}</span>
              </div>
            )}
            {shippingTotal > 0 && (
              <div className="flex justify-between items-center text-sm">
                <span className="font-medium text-slate-900">
                  {t?.shipping || "Shipping"}
                </span>
                <span className="font-medium text-slate-700">
                  €{shippingTotal.toFixed(2)}
                </span>
              </div>
            )}
            {fees > 0 && (
              <div className="flex justify-between items-center text-sm">
                <span className="font-medium text-slate-900">
                  {t?.fees || "Fees"}
                </span>
                <span className="font-medium text-slate-700">
                  €{fees.toFixed(2)}
                </span>
              </div>
            )}
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium text-slate-900">
                {t?.vat || "VAT"}
              </span>
              <span className="font-medium text-slate-700">
                €{calculatedVat.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center text-lg mt-2 pt-2 border-t border-slate-200">
              <span className="font-bold text-slate-900">
                {t?.total || "Total"}
              </span>
              <span className="font-bold text-slate-900">
                €{total.toFixed(2)}
              </span>
            </div>

            <div className="flex gap-3 mt-4">
              <Link href="/cart" onClick={closeCart} className="flex-1">
                <Button
                  variant="outline"
                  className="w-full h-12 font-medium text-base rounded-full border-[#2e3b84] text-[#2e3b84] hover:bg-[#2e3b84] hover:text-white transition-all"
                >
                  {t?.viewCart || "View Cart"}
                </Button>
              </Link>
              <Link href="/checkout" onClick={closeCart} className="flex-1">
                <Button className="w-full h-12 bg-[#2e3b84] hover:bg-[#232d66] text-white font-medium text-base rounded-full shadow-lg hover:shadow-xl transition-all">
                  {t?.checkout || "Checkout"}
                </Button>
              </Link>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
