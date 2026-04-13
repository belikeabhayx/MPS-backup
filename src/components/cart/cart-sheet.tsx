"use client";

/**
 * Calculate hours and minutes remaining until 16:00 Amsterdam time.
 * Every day is treated as a shipping day.
 */

// ─── Option B: Default shipping address ───────────────────────────────────────
//
// The CartSheet is a preview drawer — it has no address form of its own.
// WooCommerce requires at least a destination country to match a shipping zone
// and calculate rates. We pass a minimal address using the store's primary
// shipping country so rates appear in the cart preview. The user can enter
// their exact address at checkout.
//
// ✅ Change `country` to match your primary WooCommerce shipping zone country.

const DEFAULT_SHIPPING_ADDRESS: Record<string, string> = {
  first_name: "",
  last_name: "",
  address_1: "",
  city: "",
  state: "",
  postcode: "",
  country: "NL", // ← your primary shipping country (ISO 3166-1 alpha-2)
};

// ─── Valid locale codes ────────────────────────────────────────────────────────
// FIX #1: Add your supported locales here so the pathname segment is validated
// before being used as a locale, preventing any arbitrary path segment (like
// "cart" or "product") from being mistaken for a locale code.
const SUPPORTED_LOCALES = ["en", "nl", "de", "fr", "es"]; // ← adjust to your locales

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
import { translateProductHref } from "@/lib/i18n-utils";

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

  // FIX #1: Validate the pathname segment against known locales before using it.
  // Falls back to params.locale, then "en". This prevents route segments like
  // "cart" or "product" from being incorrectly treated as locale codes.
  const rawSegment = pathname?.split("/")[1] ?? "";
  const lang: string = SUPPORTED_LOCALES.includes(rawSegment)
    ? rawSegment
    : SUPPORTED_LOCALES.includes(params?.locale as string)
      ? (params.locale as string)
      : "en";

  const [dict, setDict] = useState<Dictionary>({});

  const [apiCartData, setApiCartData] = useState<CartData | null>(null);
  const [cartToken, setCartToken] = useState<string>("");
  const [nonce, setNonce] = useState<string>("");
  const [isCartLoading, setIsCartLoading] = useState(false);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);
  const [upsellProducts, setUpsellProducts] = useState<Product[]>([]);
  const [translatedProducts, setTranslatedProducts] = useState<
    Record<string, { slug: string; title: string | null }>
  >({});
  const lastUpsellLang = useRef<string>("");

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  // FIX #2: Use a ref for the serialised items string so loadApiCart's
  // useCallback dep array doesn't need `items` (which changes reference every
  // render). The ref is kept in sync via a separate effect below.
  const itemsRef = useRef(items);
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  const lastSyncRef = useRef<string>("");

  // Refs to store current token/nonce without causing re-render loops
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

  // ─── Load API Cart ───────────────────────────────────────────────────────────
  //
  // FIX #2 (continued): loadApiCart no longer lists `items` in its dep array.
  // It reads the current items from itemsRef.current instead, which is always
  // up to date without causing the callback to be recreated on every render.
  // This eliminates the potential infinite re-render loop.

  const loadApiCart = useCallback(
    async (tokenOverride?: string) => {
      const currentItems = itemsRef.current;
      const currentItemsStr = JSON.stringify(currentItems);
      if (currentItemsStr === lastSyncRef.current && !tokenOverride) {
        return;
      }

      setIsCartLoading(true);
      try {
        const effectiveToken = tokenOverride || cartTokenRef.current;
        const res = await fetchLiveCartAction(
          currentItems,
          effectiveToken || undefined,
          DEFAULT_SHIPPING_ADDRESS,
          DEFAULT_SHIPPING_ADDRESS,
          undefined,
          lang,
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
    // FIX #2: `lang` is the only real external dep now. `items` is read via ref.
    [lang],
  );

  useEffect(() => {
    if (isMounted && isOpen && items.length > 0) {
      const timer = setTimeout(() => {
        loadApiCart();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isMounted, isOpen, items, loadApiCart]);

  // FIX #3: Clear stale upsell products before fetching when the locale changes
  // so old-locale products never flash. Use a stable dep (lang + isOpen boolean)
  // instead of upsellProducts.length to avoid effect re-triggering on every
  // add/remove. The lastUpsellLang ref still guards against duplicate fetches.
  useEffect(() => {
    if (!isOpen) return;

    // If we already have products for this lang, skip
    if (lastUpsellLang.current === lang && upsellProducts.length > 0) return;

    // Clear stale products from a previous locale immediately so they don't flash
    if (lastUpsellLang.current !== lang) {
      setUpsellProducts([]);
    }

    async function loadUpsell() {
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

    loadUpsell();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, isOpen]);

  // Fetch localized product info
  useEffect(() => {
    if (!items.length) {
      setTranslatedProducts({});
      return;
    }
    const fetchTranslations = async () => {
      const newCache: Record<string, { slug: string; title: string | null }> =
        {};
      await Promise.all(
        items.map(async (item) => {
          try {
            const res = await fetch(
              `/api/translated-product-slug?slug=${encodeURIComponent(item.slug)}&lang=${lang}`,
            );
            if (res.ok) {
              const data: { slug?: string; title?: string | null } =
                await res.json();
              newCache[item.id] = {
                slug: data.slug || item.slug,
                title: data.title || item.title,
              };
            } else {
              newCache[item.id] = { slug: item.slug, title: item.title };
            }
          } catch {
            newCache[item.id] = { slug: item.slug, title: item.title };
          }
        }),
      );
      setTranslatedProducts(newCache);
    };
    fetchTranslations();
  }, [lang, items]);

  // FIX #7 & #6: Wrap the entire body in try/catch/finally so that:
  //   - couponLoading is always reset (fixes infinite-loading-state bug)
  //   - Both couponError and couponSuccess are cleared at the start of every
  //     new submission, even if the previous run threw before reaching the
  //     success/error branches (fixes stale-message bug)
  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    if (!cartTokenRef.current || !nonceRef.current) {
      setCouponError(
        t?.cartSessionNotReady || "Cart session not ready. Please wait.",
      );
      return;
    }

    // FIX #6: Always clear both states before a new attempt so they can never
    // appear simultaneously, and stale state is never left over if the action
    // throws before reaching either branch.
    setCouponLoading(true);
    setCouponError(null);
    setCouponSuccess(null);

    try {
      // FIX #7: Errors thrown by applyCouponAction are now caught below instead
      // of escaping and leaving couponLoading === true forever.
      const res = await applyCouponAction(
        couponCode.trim(),
        cartTokenRef.current,
        nonceRef.current,
        lang,
      );
      if (res.success) {
        setCouponSuccess(
          (t?.couponApplied || 'Coupon "{code}" applied!').replace(
            "{code}",
            couponCode.trim(),
          ),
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
    } catch (err) {
      console.error("applyCouponAction threw:", err);
      setCouponError(
        t?.invalidCoupon || "Something went wrong. Please try again.",
      );
    } finally {
      // FIX #7: Always runs — button can never be stuck in loading state.
      setCouponLoading(false);
    }
  };

  // FIX #4: Removed redundant `t` dep — `dict` already covers it. `items` is
  // not needed since item is passed as an argument, not closed over.
  const getShippingMessage = useCallback(
    (item: any) => {
      if (!isMounted) return t?.shipsIn7Days || "Delivers in 7 days";

      const p = dict?.product;

      // ─── FIX B: Sentinel ────────────────────────────────────────────────────
      // WooCommerce uses -1 for unlimited stock at the API level. Some plugins
      // normalise this to 9999 before it reaches the frontend. We treat BOTH as
      // "no meaningful stock count" so a genuinely well-stocked product is never
      // misclassified as backorder-only. Filter this out at the source rather
      // than scattering the magic number throughout the logic below.
      const WC_UNLIMITED_SENTINELS = new Set([-1, 9999]);
      const rawStockQty: number | null = item.stockQuantity ?? null;
      const sanitisedStockQuantity =
        rawStockQty !== null && !WC_UNLIMITED_SENTINELS.has(rawStockQty)
          ? rawStockQty
          : null;

      const availabilityStr: string = item.availability || "";

      // ─── FIX A: Robust availability parsing ─────────────────────────────────
      // WooCommerce can return several English patterns AND translated strings.
      // We derive stock facts from the structured fields (stockStatus,
      // sanitisedStockQuantity) first, and only fall back to the availability
      // string as a secondary signal. When the regex doesn't match we log a
      // warning in dev so translation misses are visible.
      const isOutOfStock =
        item.stockStatus === "outofstock" ||
        availabilityStr.toLowerCase() === "out of stock";

      // Backorder: check the structured stockStatus field first (most reliable),
      // then fall back to the availability string for themes/plugins that only
      // set the text.
      const productAllowsBackorder =
        item.stockStatus === "onbackorder" ||
        availabilityStr.toLowerCase().includes("backorder");

      // Parse a concrete in-stock number from the availability string.
      // Matches: "3 in stock", "Only 3 left in stock", "3 in stock (can be backordered)"
      const stockInAvailabilityStr =
        availabilityStr.match(/(\d+)\s+in\s+stock/i);
      const parsedPhysicalStock = stockInAvailabilityStr
        ? parseInt(stockInAvailabilityStr[1], 10)
        : null;

      if (
        parsedPhysicalStock === null &&
        availabilityStr &&
        process.env.NODE_ENV === "development"
      ) {
        // Visibility into translation misses or unexpected WC availability strings.
        console.warn(
          "[CartSheet] Could not parse stock count from availability string:",
          JSON.stringify(availabilityStr),
          "— falling back to item.stockQuantity:",
          sanitisedStockQuantity,
        );
      }

      // Prefer the parsed string value (more granular); fall back to the
      // sanitised structured field.
      const physicalStockCount =
        parsedPhysicalStock !== null && parsedPhysicalStock > 0
          ? parsedPhysicalStock
          : sanitisedStockQuantity !== null && sanitisedStockQuantity > 0
            ? sanitisedStockQuantity
            : null;

      const hasRealPhysicalStock =
        physicalStockCount !== null && physicalStockCount > 0;

      // ─── FIX C: Ambiguous data state ────────────────────────────────────────
      // If WooCommerce somehow returns both isOutOfStock and productAllowsBackorder
      // (e.g. a plugin bug), we treat the product as backorder-only rather than
      // silently falling through to "ships today". isOutOfStock is checked first
      // in the return logic below, so this state still shows "Out of Stock".
      const isBackorderOnly = productAllowsBackorder && !hasRealPhysicalStock;
      // isMixed: product has some real stock but also allows backorder.
      // No longer needs !isOutOfStock guard — if isOutOfStock is true we return
      // early before this is ever evaluated.
      const isMixed = productAllowsBackorder && hasRealPhysicalStock;
      const exceedsStock = isMixed && item.quantity > (physicalStockCount ?? 0);
      const showBackorderMsg = isBackorderOnly || exceedsStock;

      const countries =
        p?.shippingDestination || "Benelux and most EU destinations";

      if (isOutOfStock) {
        return p?.outOfStock || t?.outOfStock || "Out of Stock";
      }

      if (showBackorderMsg) {
        return (
          p?.shipsInDays || t?.shipsIn2to3Days || "Ships in 2-3 working days"
        );
      }

      const now = new Date();
      const amsterdamTime = new Date(
        now.toLocaleString("en-US", { timeZone: "Europe/Amsterdam" }),
      );
      const currentHour = amsterdamTime.getHours();
      const currentMinutes = amsterdamTime.getMinutes();
      const currentTimeInMinutes = currentHour * 60 + currentMinutes;
      const cutoffTimeInMinutes = 16 * 60;

      const currentDayStr = new Intl.DateTimeFormat("en-US", {
        timeZone: "Europe/Amsterdam",
        weekday: "long",
      }).format(now);
      const isPastCutoff = currentTimeInMinutes >= cutoffTimeInMinutes;

      if (
        (currentDayStr === "Friday" && isPastCutoff) ||
        currentDayStr === "Saturday" ||
        currentDayStr === "Sunday"
      ) {
        return (p?.shipsMonday || t?.shipsMonday || "Ships on Monday").replace(
          "{countries}",
          countries,
        );
      }

      if (isPastCutoff) {
        return (
          p?.shipsTomorrow ||
          t?.shipsTomorrow ||
          "Ships Tomorrow ({countries})."
        ).replace("{countries}", countries);
      }

      return (
        p?.shipsToday ||
        t?.shipsToday ||
        "Ships Today if ordered before 16:00 ({countries})."
      ).replace("{countries}", countries);
    },
    // FIX #4: Removed redundant `t` — `dict` covers it. `items` not needed.
    [isMounted, dict],
  );

  const baseSubtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const minorUnit = apiCartData?.totals?.currency_minor_unit ?? 2;

  // FIX #8: `formatPrice` now returns `null` when API data isn't available yet
  // instead of silently returning a client-side default. The UI can then show a
  // placeholder/skeleton rather than a misleadingly precise but incorrect figure.
  const formatPrice = (amountStr: string | undefined): number | null => {
    if (!apiCartData || amountStr === undefined) return null;
    return parseInt(amountStr, 10) / 10 ** minorUnit;
  };

  const subtotal = formatPrice(apiCartData?.totals?.total_items);
  const calculatedVat = formatPrice(apiCartData?.totals?.total_tax);
  const discount = formatPrice(apiCartData?.totals?.total_discount);
  const total = formatPrice(apiCartData?.totals?.total_price);
  const shippingTotal = formatPrice(apiCartData?.totals?.total_shipping);
  const fees = formatPrice(apiCartData?.totals?.total_fees);

  // FIX #8: For the free-shipping progress bar we still need a number.
  // Fall back to the client-side baseSubtotal only for this UI hint (not for
  // display of exact totals), so the bar still moves before the API responds.
  const cartTotalForShipping = subtotal ?? baseSubtotal;

  const remainingForFreeShipping =
    freeShippingThreshold !== null
      ? Math.max(0, freeShippingThreshold - cartTotalForShipping)
      : 0;

  // FIX #8: Helper to render a price cell — shows a subtle placeholder while
  // the API call is in flight so users aren't shown stale/wrong numbers.
  const PriceCell = ({
    value,
    prefix = "€",
    negate = false,
  }: {
    value: number | null;
    prefix?: string;
    negate?: boolean;
  }) => {
    if (value === null) {
      return (
        <span className="inline-block w-14 h-4 bg-slate-200 rounded animate-pulse" />
      );
    }
    return (
      <span>
        {negate ? "-" : ""}
        {prefix}
        {value.toFixed(2)}
      </span>
    );
  };

  if (!isMounted) return null;

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="w-full sm:max-w-md flex flex-col h-full p-0 gap-0 border-l border-slate-200 shadow-2xl z-90">
        {/* Header */}
        <SheetHeader className="px-6 py-5 border-b border-slate-100 flex flex-row items-center justify-between space-y-0">
          <SheetTitle className="font-serif text-3xl font-normal text-slate-900">
            {t?.myCart || "My Cart"}
          </SheetTitle>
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
                  return (
                    <>
                      <SanitizedHTML tag="span" content={parts[0]} />
                      <strong>{amount}</strong>
                      <SanitizedHTML tag="span" content={parts[1]} />
                    </>
                  );
                })()}
              </span>
            ) : (
              <SanitizedHTML
                tag="span"
                className="leading-snug text-center"
                content={
                  t?.freeShipping ||
                  "<strong>You have unlocked free shipping!</strong>"
                }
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
                    {/* FIX #5: Confirm before removing to protect against accidental taps */}
                    <button
                      onClick={() => {
                        if (
                          window.confirm(
                            `Remove "${item.title}" from your cart?`,
                          )
                        ) {
                          removeFromCart(item.id);
                        }
                      }}
                      className="absolute top-0 right-0 text-slate-300 hover:text-red-500 transition-colors"
                      aria-label={`Remove ${item.title} from cart`}
                    >
                      <Trash2 size={18} />
                    </button>

                    <div className="relative w-20 h-20 shrink-0 border border-[#0000001A] rounded-[8px] bg-white p-2">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-contain rounded-[8px]"
                      />
                    </div>

                    <div className="flex-1 pr-6">
                      <div className="mb-1">
                        <Link
                          href={translateProductHref(
                            `/product/${translatedProducts[item.id]?.slug || item.slug}`,
                            lang,
                          )}
                          className="hover:text-[#313f8c] transition-colors"
                        >
                          <SanitizedHTML
                            tag="h4"
                            className="font-serif text-[15px] text-slate-900 leading-tight mb-1"
                            content={
                              translatedProducts[item.id]?.title || item.title
                            }
                          />
                        </Link>
                        <div className="text-lg font-medium text-slate-700">
                          €{item.price.toFixed(2)}
                        </div>
                        <p className="text-xs text-slate-400 mt-1">
                          {getShippingMessage(item)}
                        </p>
                      </div>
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
                  className={`flex gap-3 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide select-none ${
                    isDragging ? "cursor-grabbing" : "cursor-grab"
                  }`}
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
                            const isProductOutOfStock =
                              product.stockStatus === "outofstock" ||
                              product.availability === "Out of Stock";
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
                              toast.error(
                                t?.outOfStock || "Product is out of stock.",
                              );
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
                        <Link
                          href={translateProductHref(
                            `/product/${product.slug}`,
                            lang,
                          )}
                          className="hover:text-[#313f8c] transition-colors"
                        >
                          <p className="text-[11px] leading-[1.3] text-slate-800 font-medium line-clamp-2">
                            {translatedProducts[String(product.id)]?.title ||
                              product.title}
                          </p>
                        </Link>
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

            {/* FIX #8: All price cells now use <PriceCell> which renders a
                skeleton placeholder while the API response is pending, so users
                are never shown stale client-side-calculated figures. */}
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium text-slate-900">
                {t?.subtotal || "Subtotal"}
              </span>
              <span className="font-medium text-slate-700">
                <PriceCell value={subtotal} />
              </span>
            </div>
            {discount !== null && discount > 0 && (
              <div className="flex justify-between items-center text-sm text-green-600">
                <span className="font-medium">{t?.discount || "Discount"}</span>
                <span className="font-medium">
                  <PriceCell value={discount} negate />
                </span>
              </div>
            )}
            {shippingTotal !== null && shippingTotal > 0 && (
              <div className="flex justify-between items-center text-sm">
                <span className="font-medium text-slate-900">
                  {t?.shipping || "Shipping"}
                </span>
                <span className="font-medium text-slate-700">
                  <PriceCell value={shippingTotal} />
                </span>
              </div>
            )}
            {fees !== null && fees > 0 && (
              <div className="flex justify-between items-center text-sm">
                <span className="font-medium text-slate-900">
                  {t?.fees || "Fees"}
                </span>
                <span className="font-medium text-slate-700">
                  <PriceCell value={fees} />
                </span>
              </div>
            )}
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium text-slate-900">
                {t?.vat || "VAT"}
              </span>
              <span className="font-medium text-slate-700">
                <PriceCell value={calculatedVat} />
              </span>
            </div>
            <div className="flex justify-between items-center text-lg mt-2 pt-2 border-t border-slate-200">
              <span className="font-bold text-slate-900">
                {t?.total || "Total"}
              </span>
              <span className="font-bold text-slate-900">
                <PriceCell value={total} />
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
