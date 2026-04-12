"use client";

import React, { useEffect, useState, useTransition, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useParams, usePathname } from "next/navigation";
import { Loader2, ShoppingBag, ShoppingCart, Trash2, Minus, Plus, AlertCircle } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { placeOrder, fetchCurrentCustomer, fetchLiveCartAction } from "@/lib/actions";
import { subscribeToNewsletter } from "@/components/updates/actions";
import { formatPostcode } from "@/lib/utils";
import { toast } from "sonner";
import { WcCountry } from "@/lib/api/locations";
import { WooCartData } from "@/lib/api/cart";

interface Dictionary {
    checkout?: {
        yourCheckout?: string;
        private?: string;
        business?: string;
        firstName?: string;
        lastName?: string;
        companyName?: string;
        country?: string;
        selectCountry?: string;
        streetAddress?: string;
        enterStreet?: string;
        postcode?: string;
        city?: string;
        email?: string;
        phone?: string;
        phoneTooltip?: string;
        invoiceAddress?: string;
        sameAsShipping?: string;
        differentBilling?: string;
        selectPayment?: string;
        selectOne?: string;
        yourOrder?: string;
        subtotal?: string;
        enterAddressShipping?: string;
        totalExcl?: string;
        vat?: string;
        shipping?: string;
        free?: string;
        totalIncl?: string;
        placingOrder?: string;
        proceedToCheckout?: string;
        acceptTerms?: string;
        acceptNewsletter?: string;
        cartEmpty?: string;
        addProducts?: string;
        continueShopping?: string;
        haveAccount?: string;
        loginHere?: string;
        orGuest?: string;
        noShippingOptions?: string;
        coupon?: string;
    };
    cart?: {
        couponCode?: string;
    }
}

// ─── Constants ────────────────────────────────────────────────────────────────

// ─── Form Input ───────────────────────────────────────────────────────────────

function Field({
    label, name, type = "text", placeholder = "", required = false,
    value, onChange, error
}: {
    label: string; name: string; type?: string; placeholder?: string;
    required?: boolean; value?: string; onChange?: (v: string) => void;
    error?: string;
}) {
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={name} className="text-sm text-slate-600 font-medium">
                {label}
            </label>
            <input
                id={name}
                name={name}
                type={type}
                required={required}
                placeholder={placeholder}
                value={value}
                onChange={onChange ? (e) => onChange(e.target.value) : undefined}
                className={`w-full border rounded-lg px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 bg-white transition-all ${
                    error 
                    ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" 
                    : "border-slate-200 focus:ring-[#2e3b84]/20 focus:border-[#2e3b84]"
                }`}
            />
            {error && (
                <span className="text-xs text-red-500 font-medium">
                    {error}
                </span>
            )}
        </div>
    );
}

// ─── Skeleton ────────────────────────────────────────────────────────────────

function SkeletonBox({ className = "" }: { className?: string }) {
    return <div className={`bg-slate-200 rounded-lg animate-pulse ${className}`} />;
}

function CheckoutSkeleton() {
    return (
        <div className="flex-1 w-full bg-slate-50/50 min-h-screen">
            <div className="container max-w-7xl mx-auto px-4 py-8 md:py-10">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                    {/* Left column skeleton */}
                    <div className="flex-1 space-y-5 w-full min-w-0">
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
                            {/* Title */}
                            <SkeletonBox className="h-6 w-40" />
                            {/* Toggle */}
                            <SkeletonBox className="h-9 w-44 rounded-lg" />
                            {/* Fields */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5"><SkeletonBox className="h-4 w-20" /><SkeletonBox className="h-10" /></div>
                                <div className="space-y-1.5"><SkeletonBox className="h-4 w-20" /><SkeletonBox className="h-10" /></div>
                            </div>
                            <div className="space-y-1.5"><SkeletonBox className="h-4 w-32" /><SkeletonBox className="h-10" /></div>
                            <div className="space-y-1.5"><SkeletonBox className="h-4 w-28" /><SkeletonBox className="h-10" /></div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5"><SkeletonBox className="h-4 w-24" /><SkeletonBox className="h-10" /></div>
                                <div className="space-y-1.5"><SkeletonBox className="h-4 w-24" /><SkeletonBox className="h-10" /></div>
                            </div>
                            <div className="space-y-1.5"><SkeletonBox className="h-4 w-16" /><SkeletonBox className="h-10" /></div>
                            <div className="space-y-1.5"><SkeletonBox className="h-4 w-28" /><SkeletonBox className="h-10" /></div>
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
                            <SkeletonBox className="h-5 w-36" />
                            <SkeletonBox className="h-14 rounded-xl" />
                            <SkeletonBox className="h-14 rounded-xl" />
                        </div>
                    </div>

                    {/* Right column skeleton */}
                    <div className="w-full md:w-[320px] lg:w-[380px] shrink-0 space-y-5 max-w-full">
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
                            <SkeletonBox className="h-5 w-44" />
                            <SkeletonBox className="h-4 w-24" />
                            <SkeletonBox className="h-8 rounded-md" />
                            <SkeletonBox className="h-8 rounded-md" />
                            <SkeletonBox className="h-8 rounded-md" />
                        </div>

                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
                            <SkeletonBox className="h-5 w-28" />
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <SkeletonBox className="w-12 h-12 shrink-0 rounded-lg" />
                                    <div className="flex-1 space-y-1.5">
                                        <SkeletonBox className="h-4 w-3/4" />
                                        <SkeletonBox className="h-3 w-1/2" />
                                    </div>
                                    <SkeletonBox className="h-5 w-12 shrink-0" />
                                </div>
                            ))}
                            <div className="pt-3 border-t border-slate-100 space-y-2">
                                <SkeletonBox className="h-4 w-full" />
                                <SkeletonBox className="h-4 w-5/6" />
                                <SkeletonBox className="h-4 w-4/6" />
                                <SkeletonBox className="h-6 w-full mt-2" />
                            </div>
                            <SkeletonBox className="h-12 rounded-full mt-2" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CheckoutClient({ countries }: { countries: WcCountry[] }) {
    const { items, updateQuantity, removeFromCart, clearCart } = useCartStore();
    const router = useRouter();
    const params = useParams();
    const pathname = usePathname();
    const lang = (params?.locale as string) || "en";
    const [dict, setDict] = useState<Dictionary>({});
    const [isMounted, setIsMounted] = useState(false);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    const t = dict?.checkout;

    // Form state
    const [customerType, setCustomerType] = useState<"private" | "business">("private");
    const [billingOption, setBillingOption] = useState<"same" | "different">("same");
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [acceptNewsletter, setAcceptNewsletter] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [checkoutId, setCheckoutId] = useState<string>("");

    useEffect(() => {
        // Generate a unique ID for this checkout session to prevent duplicate orders
        const existingId = localStorage.getItem('wc_checkout_id');
        if (existingId) {
            setCheckoutId(existingId);
        } else {
            // Fallback for crypto.randomUUID() in non-secure contexts
            const newId = typeof crypto !== 'undefined' && crypto.randomUUID 
                ? crypto.randomUUID() 
                : Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
            setCheckoutId(newId);
            localStorage.setItem('wc_checkout_id', newId);
        }
    }, []);

    // Country
    const [country, setCountry] = useState("NL");

    const selectedCountryObj = countries?.find((c) => c.code === country);
    const hasStates = selectedCountryObj?.states && selectedCountryObj.states.length > 0;

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const [formDataVal, setFormDataVal] = useState({
        first_name: "", last_name: "", company: "", address_1: "", postcode: "", city: "", state: "", email: "", phone: "",
        billing_first_name: "", billing_last_name: "", billing_address_1: "", billing_postcode: "", billing_city: "", billing_state: ""
    });

    const handleFieldChange = (name: string, value: string) => {
        setFormDataVal(prev => ({ ...prev, [name]: value }));
    };

    // --- Dynamic Content State ---
    const [cartToken, setCartToken] = useState<string>(() => {
        // Fix #2: Restore cartToken from localStorage so it survives page reloads
        if (typeof window !== 'undefined') {
            return localStorage.getItem('wc_cart_token') || '';
        }
        return '';
    });
    const [apiCartData, setApiCartData] = useState<WooCartData | null>(null);
    const [isCartLoading, setIsCartLoading] = useState(false);
    const [shippingMethod, setShippingMethod] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("");
    const [customerLoading, setCustomerLoading] = useState(true); // Fix #10: loading state for autofill

    // --- Refs for stable callbacks ---
    const formDataRef = useRef(formDataVal);
    const cartTokenRef = useRef(cartToken);
    const shippingMethodRef = useRef(shippingMethod);
    const countryRef = useRef(country);
    const customerTypeRef = useRef(customerType);
    const billingOptionRef = useRef(billingOption);
    const paymentMethodRef = useRef(paymentMethod);

    // Sync refs with state
    useEffect(() => { formDataRef.current = formDataVal; }, [formDataVal]);
    useEffect(() => { cartTokenRef.current = cartToken; }, [cartToken]);
    useEffect(() => { shippingMethodRef.current = shippingMethod; }, [shippingMethod]);
    useEffect(() => { countryRef.current = country; }, [country]);
    useEffect(() => { customerTypeRef.current = customerType; }, [customerType]);
    useEffect(() => { billingOptionRef.current = billingOption; }, [billingOption]);
    useEffect(() => { paymentMethodRef.current = paymentMethod; }, [paymentMethod]);

    const loadApiCart = useCallback(async () => {
        if (items.length === 0) return;

        const currentFormData = formDataRef.current;
        const currentCountry = countryRef.current;
        const currentCustomerType = customerTypeRef.current;
        const currentBillingOption = billingOptionRef.current;
        const currentShippingMethod = shippingMethodRef.current;
        const currentCartToken = cartTokenRef.current;

        // Requirement: minimum address data before syncing to backend
        // (street + postcode + city + email)
        const isShippingFilled = !!(currentFormData.address_1 && currentFormData.postcode && currentFormData.city);
        const isBillingFilled = currentBillingOption === 'same' 
            ? isShippingFilled 
            : !!(currentFormData.billing_address_1 && currentFormData.billing_postcode && currentFormData.billing_city);

        if (!isShippingFilled || !isBillingFilled) {
            console.log("Skipping cart sync: address not fully filled.");
            return;
        }

        setIsCartLoading(true);

        const currentCountryCode = currentCountry || 'NL';

        const shippingAddress = {
            first_name: currentFormData.first_name,
            last_name: currentFormData.last_name,
            company: currentCustomerType === 'business' ? currentFormData.company : '',
            address_1: currentFormData.address_1,
            city: currentFormData.city,
            state: currentFormData.state,
            postcode: formatPostcode(currentFormData.postcode, currentCountryCode),
            country: currentCountryCode,
        };

        const billingAddress = currentBillingOption === 'same' 
            ? {
                ...shippingAddress,
                email: currentFormData.email,
                phone: currentFormData.phone,
            }
            : {
                first_name: currentFormData.billing_first_name || currentFormData.first_name,
                last_name: currentFormData.billing_last_name || currentFormData.last_name,
                company: currentCustomerType === 'business' ? currentFormData.company : '',
                address_1: currentFormData.billing_address_1 || currentFormData.address_1,
                city: currentFormData.billing_city || currentFormData.city,
                state: currentFormData.billing_state || currentFormData.state,
                postcode: formatPostcode(currentFormData.billing_postcode || currentFormData.postcode, currentCountryCode),
                country: currentCountryCode,
                email: currentFormData.email,
                phone: currentFormData.phone,
            };

        // Fix #1: Use fetchLiveCartAction (proper Server Action wrapper)
        const res = await fetchLiveCartAction(
            items, 
            currentCartToken || undefined, 
            billingAddress, 
            shippingAddress, 
            currentShippingMethod
        );

        if (res.success && res.data) {
            const newToken = res.cartToken || '';
            if (newToken !== currentCartToken) {
                setCartToken(newToken);
                if (newToken) localStorage.setItem('wc_cart_token', newToken);
            }
            
            setApiCartData(res.data);
            setFieldErrors({}); // Clear any previous sync errors

            // Auto-select first options if none chosen
            if (!currentShippingMethod && res.data.shipping_rates?.[0]?.shipping_rates?.length > 0) {
                setShippingMethod(res.data.shipping_rates[0].shipping_rates[0].rate_id);
            }
            if (!paymentMethodRef.current && res.data.payment_methods?.length > 0) {
                setPaymentMethod(res.data.payment_methods[0]);
            }
        } else if (res.errors) {
            setFieldErrors(res.errors);
        }
        setIsCartLoading(false);
    }, [items]); // Stable: only re-create if items in Zustand cart change

    // Initial load + Customer Fetch
    useEffect(() => {
        setIsMounted(true);
        fetchCurrentCustomer().then(customer => {
            if (customer) {
                setIsLoggedIn(true);
                setFormDataVal(prev => ({
                    ...prev,
                    first_name: customer.billing?.first_name || customer.first_name || "",
                    last_name: customer.billing?.last_name || customer.last_name || "",
                    company: customer.billing?.company || "",
                    address_1: customer.billing?.address_1 || "",
                    postcode: customer.billing?.postcode || "",
                    city: customer.billing?.city || "",
                    email: customer.billing?.email || customer.email || "",
                    phone: customer.billing?.phone || ""
                }));
                if (customer.billing?.company) {
                    setCustomerType("business");
                }
                if (customer.billing?.country) {
                    setCountry(customer.billing.country);
                }
            }
            setCustomerLoading(false);
        }).catch(() => setCustomerLoading(false));
    }, []);

    // Sync cart when meaningful dependencies change
    useEffect(() => {
        if (!isMounted) return;
        
        // Only trigger sync on meaningful address/shipping changes
        const timer = setTimeout(() => {
            loadApiCart();
        }, 1000); // 1s debounce
        
        return () => clearTimeout(timer);
    }, [
        isMounted, 
        items, 
        country, 
        formDataVal.postcode, 
        formDataVal.address_1, 
        formDataVal.city, 
        shippingMethod, 
        loadApiCart,
        customerType,
        billingOption
    ]);

    if (!isMounted || customerLoading) {
        return (
            <CheckoutSkeleton />
        );
    }

    if (items.length === 0) {
        return (
            <div className="w-full h-full flex items-center justify-center min-h-[50vh]">
                <div className="container max-w-4xl mx-auto px-4 py-20 text-center">
                    <ShoppingCart className="mx-auto mb-4 text-slate-300" size={64} />
                    <h1 className="text-2xl font-bold text-slate-700 mb-2">{t?.cartEmpty || "Your cart is empty"}</h1>
                    <p className="text-slate-500 mb-6">{t?.addProducts || "Add some products before checking out."}</p>
                    <Link href="/" className="inline-block bg-[#2e3b84] hover:bg-[#232d66] text-white font-medium px-6 py-3 rounded-lg transition-colors">
                        {t?.continueShopping || "Continue Shopping"}
                    </Link>
                </div>
            </div>
        );
    }

    const canSubmit =
        !!cartToken &&
        !!paymentMethod &&
        !!shippingMethod &&
        !!apiCartData &&
        !isCartLoading;

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!acceptTerms) {
            setError("Please accept the terms and conditions to proceed.");
            return;
        }

        // Extra safety: if the WooCommerce cart session has not been established
        // yet, prevent submitting and show a clear, user-friendly message.
        if (!cartToken || !apiCartData) {
            setError("Your cart is still syncing with our server. Please wait a moment and try again.");
            return;
        }

        setError(null);
        setFieldErrors({});

        const formData = new FormData(e.currentTarget);

        // Inject cart, shipping, payment
        formData.set("cartToken", cartToken);
        formData.set("billing_option", billingOption);
        const cartPayload = items.map((item) => ({ id: item.id, quantity: item.quantity }));
        formData.set("cart", JSON.stringify(cartPayload));
        formData.set("shipping_method", shippingMethod);
        formData.set("country", country || "NL");
        formData.set("checkout_id", checkoutId);

        // Fix #3: Pass real shipping total so WooCommerce sets it correctly on the order
        if (apiCartData?.totals?.total_shipping && apiCartData?.totals?.currency_minor_unit !== undefined) {
            const shippingTotal = (parseInt(apiCartData.totals.total_shipping, 10) / (10 ** apiCartData.totals.currency_minor_unit)).toFixed(2);
            formData.set("shipping_total", shippingTotal);
        }

        // Override payment method with selected one
        formData.set("payment_method_id", paymentMethod);

        startTransition(async () => {
            // Handle newsletter subscription if checked
            if (acceptNewsletter && formDataVal.email) {
                const newsletterFormData = new FormData();
                newsletterFormData.set('email', formDataVal.email);
                subscribeToNewsletter(null, newsletterFormData).then(res => {
                    if (res.success) {
                        toast.success("Subscribed to newsletter successfully!");
                    } else if (res.error) {
                        toast.error(res.error);
                    }
                }).catch(err => {
                    console.error("Newsletter subscription error:", err);
                });
            }

            const result = await placeOrder(formData);
            if (result.success && result.orderId) {
                clearCart();
                // Clear the persisted cart token and checkout ID on successful order
                localStorage.removeItem('wc_cart_token');
                localStorage.removeItem('wc_checkout_id');

                const isOnlinePayment = result.paymentMethod?.startsWith('mollie_wc_gateway');

                if (isOnlinePayment) {
                    // Use the payment_url provided directly by WooCommerce/Mollie.
                    // This is the canonical redirect URL — building it manually risks
                    // using the wrong domain or missing gateway-specific query params.
                    if (result.paymentUrl) {
                        window.location.href = result.paymentUrl;
                    } else if (result.orderKey) {
                        // Fallback: construct from env var if WC didn't return payment_url
                        const WP_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL ?? 'https://mps.digital-monkey.in';
                        window.location.href = `${WP_URL}/checkout/order-pay/${result.orderId}/?pay_for_order=true&key=${result.orderKey}`;
                    }
                } else {
                    // Offline payment (bank transfer) — show our own success page
                    router.push(`/checkout/success?order_id=${result.orderId}&payment_method=${encodeURIComponent(result.paymentMethod ?? 'bacs')}`);
                }
            } else {
                setError(result.error ?? "Something went wrong. Please try again.");
                if (result.errors) {
                    setFieldErrors(result.errors);
                }
            }
        });
    }

    return (
        <div className="flex-1 w-full min-h-screen bg-white">
            <div className="container max-w-7xl mx-auto px-4 py-8 md:py-10 lg:py-14 xl:py-10">

                {/* ── Guest / Login Banner ── */}
                {!isLoggedIn && (
                    <p className="text-center text-slate-600 text-sm mb-8">
                        {t?.haveAccount || "Do you have an account?"}{" "}
                        <Link href={`/${lang}/login?callbackUrl=${encodeURIComponent(pathname)}`} className="text-[#2e3b84] font-semibold underline underline-offset-2 hover:text-[#232d66]">
                            {t?.loginHere || "Login here"}
                        </Link>{" "}
                        {t?.orGuest || "or Continue as guest"}
                    </p>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="flex flex-col md:flex-row gap-6 items-start">

                        {/* ══════════════════════════════════════════
                                LEFT COLUMN
                            ══════════════════════════════════════════ */}
                        <div className="flex-1 space-y-5 min-w-0">

                            {/* ── Your Checkout card ── */}
                            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                                {/* Title */}
                                <div className="flex items-center gap-2 mb-5">
                                    <ShoppingBag size={20} className="text-[#2e3b84]" />
                                    <h1 className="text-xl font-bold text-[#2e3b84]">{t?.yourCheckout || "Your Checkout"}</h1>
                                </div>

                                {/* Private / Business toggle */}
                                <div className="flex gap-0 mb-6 bg-slate-100 rounded-lg p-1 w-fit">
                                    {(["private", "business"] as const).map((type) => (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => setCustomerType(type)}
                                            className={`px-5 py-2 rounded-md text-sm font-medium capitalize transition-all ${customerType === type
                                                ? "bg-[#2e3b84] text-white shadow-sm"
                                                : "text-slate-500 hover:text-slate-700"
                                                }`}
                                        >
                                            {type === 'private' ? (t?.private || 'Private') : (t?.business || 'Business')}
                                        </button>
                                    ))}
                                </div>

                                {/* Form fields */}
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <Field label={t?.firstName || "First name"} name="first_name" placeholder={t?.firstName || "First name"} required value={formDataVal.first_name} onChange={(v) => handleFieldChange("first_name", v)} error={fieldErrors.first_name} />
                                        <Field label={t?.lastName || "Last name"} name="last_name" placeholder={t?.lastName || "Last name"} required value={formDataVal.last_name} onChange={(v) => handleFieldChange("last_name", v)} error={fieldErrors.last_name} />
                                    </div>

                                    {/* Company — only for business */}
                                    {customerType === "business" && (
                                        <Field label={t?.companyName || "Company name"} name="company" placeholder={t?.companyName || "Company name"} required value={formDataVal.company} onChange={(v) => handleFieldChange("company", v)} error={fieldErrors.company} />
                                    )}

                                    {/* Country & State */}
                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="country_select" className="text-sm text-slate-600 font-medium">
                                            {t?.country || "Country / Region"}
                                        </label>
                                        <div className="relative">
                                            <select
                                                id="country_select"
                                                value={country}
                                                onChange={(e) => {
                                                    setCountry(e.target.value);
                                                    handleFieldChange("state", "");
                                                    handleFieldChange("billing_state", "");
                                                }}
                                                className={`w-full appearance-none border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 bg-white pr-10 ${
                                                    fieldErrors.country 
                                                    ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" 
                                                    : "border-slate-200 focus:ring-[#2e3b84]/20 focus:border-[#2e3b84]"
                                                }`}
                                            >
                                                <option value="">{t?.selectCountry || "Select your country"}</option>
                                                {countries?.map((c) => (
                                                    <option key={c.code} value={c.code}>{c.name}</option>
                                                ))}
                                            </select>
                                            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">▼</span>
                                        </div>
                                        {fieldErrors.country && <span className="text-xs text-red-500 font-medium">{fieldErrors.country}</span>}
                                    </div>

                                    {/* State */}
                                    {hasStates && (
                                        <div className="flex flex-col gap-1.5 mt-1">
                                            <label htmlFor="state_input" className="text-sm text-slate-600 font-medium">State / County</label>
                                            <div className="relative">
                                                <select
                                                    id="state_input"
                                                    name="state"
                                                    value={formDataVal.state}
                                                    required={hasStates}
                                                    onChange={(e) => handleFieldChange("state", e.target.value)}
                                                    className={`w-full appearance-none border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 bg-white pr-10 ${
                                                        fieldErrors.state || (fieldErrors.shipping_address && fieldErrors.shipping_address.toLowerCase().includes('state'))
                                                        ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" 
                                                        : "border-slate-200 focus:ring-[#2e3b84]/20 focus:border-[#2e3b84]"
                                                    }`}
                                                >
                                                    <option value="">Select a state</option>
                                                    {selectedCountryObj?.states.map((s) => (
                                                        <option key={s.code} value={s.code}>{s.name}</option>
                                                    ))}
                                                </select>
                                                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">▼</span>
                                            </div>
                                            {fieldErrors.state && <span className="text-xs text-red-500 font-medium">{fieldErrors.state}</span>}
                                        </div>
                                    )}

                                    {/* Street address */}
                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="address_1" className="text-sm text-slate-600 font-medium">
                                            {t?.streetAddress || "Street Address"}
                                        </label>
                                        <div className="relative">
                                            <input
                                                id="address_1"
                                                name="address_1"
                                                required
                                                placeholder={t?.enterStreet || "Enter street address"}
                                                className={`w-full border rounded-lg px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 bg-white pr-10 ${
                                                    fieldErrors.address_1 || (fieldErrors.shipping_address && fieldErrors.shipping_address.toLowerCase().includes('street'))
                                                    ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" 
                                                    : "border-slate-200 focus:ring-[#2e3b84]/20 focus:border-[#2e3b84]"
                                                }`}
                                                value={formDataVal.address_1}
                                                onChange={(e) => handleFieldChange("address_1", e.target.value)}
                                            />
                                            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">▼</span>
                                        </div>
                                        {fieldErrors.address_1 && <span className="text-xs text-red-500 font-medium">{fieldErrors.address_1}</span>}
                                    </div>

                                   <div className="grid grid-cols-2 gap-4">
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="postcode" className="text-sm text-slate-600 font-medium">
                                                {t?.postcode || "Postcode / Zip"}
                                            </label>
                                            <div className="relative">
                                                <input
                                                    id="postcode"
                                                    name="postcode"
                                                    type="text"
                                                    required
                                                    placeholder={t?.postcode || "Postcode/Zip"}
                                                    value={formDataVal.postcode}
                                                    onChange={(e) => handleFieldChange("postcode", e.target.value)}
                                                    className={`w-full border rounded-lg px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 bg-white transition-all ${
                                                        (fieldErrors.postcode || (fieldErrors.shipping_address && fieldErrors.shipping_address.toLowerCase().includes('postcode')))
                                                        ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" 
                                                        : "border-slate-200 focus:ring-[#2e3b84]/20 focus:border-[#2e3b84]"
                                                    } ${isCartLoading && formDataVal.postcode ? "pr-10" : ""}`}
                                                />
                                                {isCartLoading && formDataVal.postcode && (
                                                    <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 animate-spin text-[#2e3b84]" size={16} />
                                                )}
                                            </div>
                                            {(fieldErrors.postcode || (fieldErrors.shipping_address && fieldErrors.shipping_address.toLowerCase().includes('postcode'))) && (
                                                <span className="text-xs text-red-500 font-medium">
                                                    {fieldErrors.postcode || fieldErrors.shipping_address}
                                                </span>
                                            )}
                                        </div>
                                        <Field label={t?.city || "Town / City"} name="city" placeholder={t?.city || "Town/City"} required value={formDataVal.city} onChange={(v) => handleFieldChange("city", v)} error={fieldErrors.city} />
                                    </div>

                                    <Field label={t?.email || "E-mail"} name="email" type="email" placeholder={t?.email || "Enter your e-mail address"} required value={formDataVal.email} onChange={(v) => handleFieldChange("email", v)} error={fieldErrors.email} />

                                    {/* Phone with tooltip */}
                                    <div className="flex flex-col gap-1.5">
                                        <div className="flex items-center gap-1.5">
                                            <label htmlFor="phone" className="text-sm text-slate-600 font-medium">{t?.phone || "Phone number"}</label>
                                            <span
                                                title={t?.phoneTooltip || "We'll use this to contact you about your order"}
                                                className="w-4 h-4 rounded-full border border-slate-400 text-slate-400 text-[10px] flex items-center justify-center cursor-help select-none"
                                            >?</span>
                                        </div>
                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            placeholder={t?.phone || "Enter your mobile number"}
                                            className={`w-full border rounded-lg px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 bg-white ${
                                                fieldErrors.phone 
                                                ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" 
                                                : "border-slate-200 focus:ring-[#2e3b84]/20 focus:border-[#2e3b84]"
                                            }`}
                                            value={formDataVal.phone}
                                            onChange={(e) => handleFieldChange("phone", e.target.value)}
                                        />
                                        {fieldErrors.phone && <span className="text-xs text-red-500 font-medium">{fieldErrors.phone}</span>}
                                    </div>
                                </div>
                            </div>

                            {/* ── Invoice / Billing address card ── */}
                            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="text-lg">🧾</span>
                                    <h2 className="text-lg font-bold text-slate-800">{t?.invoiceAddress || "Invoice address"}</h2>
                                </div>

                                <div className="space-y-3">
                                    {/* Same as shipping */}
                                    <label className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${billingOption === "same"
                                        ? "border-slate-200 bg-slate-50"
                                        : "border-slate-200 bg-white"
                                        }`}>
                                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${billingOption === "same" ? "border-slate-300" : "border-slate-300"
                                            }`}>
                                            {billingOption === "same" && <div className="w-2 h-2 rounded-full bg-slate-400" />}
                                        </div>
                                        <input
                                            type="radio"
                                            name="billing_option"
                                            value="same"
                                            checked={billingOption === "same"}
                                            onChange={() => setBillingOption("same")}
                                            className="sr-only"
                                        />
                                        <span className="text-sm text-slate-700 font-medium">{t?.sameAsShipping || "Same as shipping address"}</span>
                                    </label>

                                    {/* Different billing address */}
                                    <label className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${billingOption === "different"
                                        ? "border-[#2e3b84] bg-[#2e3b84]/5"
                                        : "border-slate-200 bg-white"
                                        }`}>
                                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${billingOption === "different" ? "border-[#2e3b84]" : "border-slate-300"
                                            }`}>
                                            {billingOption === "different" && <div className="w-2 h-2 rounded-full bg-[#2e3b84]" />}
                                        </div>
                                        <input
                                            type="radio"
                                            name="billing_option"
                                            value="different"
                                            checked={billingOption === "different"}
                                            onChange={() => setBillingOption("different")}
                                            className="sr-only"
                                        />
                                        <span className="text-sm text-slate-700 font-medium">{t?.differentBilling || "Different billing address"}</span>
                                    </label>

                                    {/* Extra billing fields */}
                                    {billingOption === "different" && (
                                        <div className="pt-2 space-y-4 border-t border-slate-100 mt-2">
                                            <div className="grid grid-cols-2 gap-4">
                                                <Field label={t?.firstName || "First name"} name="billing_first_name" placeholder={t?.firstName || "First name"} value={formDataVal.billing_first_name} onChange={(v) => handleFieldChange("billing_first_name", v)} error={fieldErrors.billing_first_name} />
                                                <Field label={t?.lastName || "Last name"} name="billing_last_name" placeholder={t?.lastName || "Last name"} value={formDataVal.billing_last_name} onChange={(v) => handleFieldChange("billing_last_name", v)} error={fieldErrors.billing_last_name} />
                                            </div>
                                            <Field label={t?.streetAddress || "Street Address"} name="billing_address_1" placeholder={t?.enterStreet || "Enter street address"} value={formDataVal.billing_address_1} onChange={(v) => handleFieldChange("billing_address_1", v)} error={fieldErrors.billing_address_1 || (fieldErrors.billing_address && fieldErrors.billing_address.toLowerCase().includes('street') ? fieldErrors.billing_address : undefined)} />
                                            <div className="grid grid-cols-2 gap-4">
                                                <Field 
                                                    label={t?.postcode || "Postcode / Zip"} 
                                                    name="billing_postcode" 
                                                    placeholder={t?.postcode || "Postcode/Zip"} 
                                                    value={formDataVal.billing_postcode} 
                                                    onChange={(v) => handleFieldChange("billing_postcode", v)} 
                                                    error={fieldErrors.billing_postcode || (fieldErrors.billing_address && fieldErrors.billing_address.toLowerCase().includes('postcode') ? fieldErrors.billing_address : undefined)} 
                                                />
                                                <Field label={t?.city || "Town / City"} name="billing_city" placeholder={t?.city || "Town/City"} value={formDataVal.billing_city} onChange={(v) => handleFieldChange("billing_city", v)} error={fieldErrors.billing_city} />
                                            </div>
                                            {/* Billing State */}
                                            {hasStates && (
                                                <div className="flex flex-col gap-1.5 mt-1">
                                                    <label htmlFor="billing_state_input" className="text-sm text-slate-600 font-medium">State / County</label>
                                                    <div className="relative">
                                                        <select
                                                            id="billing_state_input"
                                                            name="billing_state"
                                                            value={formDataVal.billing_state}
                                                            required={hasStates}
                                                            onChange={(e) => handleFieldChange("billing_state", e.target.value)}
                                                            className={`w-full appearance-none border rounded-lg px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 bg-white pr-10 ${
                                                                fieldErrors.billing_state || (fieldErrors.billing_address && fieldErrors.billing_address.toLowerCase().includes('state'))
                                                                ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" 
                                                                : "border-slate-200 focus:ring-[#2e3b84]/20 focus:border-[#2e3b84]"
                                                            }`}
                                                        >
                                                            <option value="">Select a state</option>
                                                            {selectedCountryObj?.states.map((s) => (
                                                                <option key={s.code} value={s.code}>{s.name}</option>
                                                            ))}
                                                        </select>
                                                        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">▼</span>
                                                    </div>
                                                    {fieldErrors.billing_state && <span className="text-xs text-red-500 font-medium">{fieldErrors.billing_state}</span>}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* ══════════════════════════════════════════
                                RIGHT COLUMN
                            ══════════════════════════════════════════ */}
                        <div className="w-full md:w-[320px] lg:w-[380px] shrink-0 space-y-5 max-w-full">

                            {/* ── Select Payment Mode ── */}
                            <div className="bg-[#F7F8FB] rounded-xl p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <Image src="/svg/wallet.svg" alt="Wallet" width={24} height={24} className="shrink-0" />
                                    <h2 className="text-[24px] font-medium font-satoshi text-black">{t?.selectPayment || "Select Payment Mode"}</h2>
                                </div>
                                <div className="h-px w-full bg-slate-200 mb-4" />
                                <p className="text-[18px] font-medium font-satoshi text-black mb-6">{t?.selectOne || "Select any one"}</p>

                                <div className="space-y-4">
                                    {isCartLoading && !apiCartData ? (
                                        <div className="flex justify-center p-4"><Loader2 className="animate-spin text-slate-300" size={24} /></div>
                                    ) : (
                                        apiCartData?.payment_methods?.map((pm: string) => (
                                            <label
                                                key={pm}
                                                onClick={() => setPaymentMethod(pm)}
                                                className="flex items-center gap-4 cursor-pointer group"
                                            >
                                                <div className={`w-[22px] h-[22px] rounded-full shrink-0 transition-colors ${paymentMethod === pm
                                                    ? "bg-[#2e3b84]"
                                                    : "bg-white shadow-sm"
                                                    }`}>
                                                </div>
                                                <input type="radio" name="payment_ui" value={pm} checked={paymentMethod === pm} onChange={() => setPaymentMethod(pm)} className="sr-only" />
                                                <span className="text-[14px] font-satoshi capitalize text-black">
                                                    {pm.replace('mollie_wc_gateway_', '').replace('bacs', 'Direct Bank Transfer')}
                                                </span>
                                            </label>
                                        ))
                                    )}
                                </div>
                            </div>

                            {/* ── Your Order ── */}
                            <div className="bg-[#F7F8FB] rounded-2xl shadow-sm p-6">
                                <div className="flex items-center gap-2 mb-5">
                                    <Image src="/svg/cart.svg" alt="cart" width={24} height={24} className="shrink-0" />
                                    <h2 className="text-[24px] font-medium font-satoshi text-black">{t?.yourOrder || "Your Order"}</h2>
                                </div>

                                {/* Cart Items */}
                                <div className="space-y-4 mb-5">
                                    {items.map((item) => (
                                        <div key={item.id} className="flex items-center gap-3">
                                            <div className="relative w-12 h-12 shrink-0 bg-slate-50 rounded-lg border border-slate-100 p-1">
                                                <Image src={item.image} alt={item.title} fill className="object-contain p-0.5" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-slate-800 line-clamp-1">{item.title}</p>
                                                {/* Quantity controls */}
                                                <div className="flex items-center gap-2 mt-1">
                                                    <button
                                                        type="button"
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        disabled={item.quantity <= 1}
                                                        className="w-5 h-5 flex items-center justify-center border border-slate-300 rounded text-slate-600 hover:bg-slate-50 disabled:opacity-40 text-xs"
                                                    >
                                                        <Minus size={10} />
                                                    </button>
                                                    <span className="text-sm font-medium text-slate-800 min-w-[16px] text-center">{item.quantity}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="w-5 h-5 flex items-center justify-center border border-slate-300 rounded text-slate-600 hover:bg-slate-50 text-xs"
                                                    >
                                                        <Plus size={10} />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-2 shrink-0">
                                                <span className="text-sm font-semibold text-slate-800">
                                                    €{(item.price * item.quantity).toFixed(2)}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-slate-300 hover:text-red-400 transition-colors mt-0.5"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Subtotal */}
                                <div className="flex justify-between items-center py-3 border-t border-slate-100 text-sm">
                                    <span className="font-semibold text-slate-800">{t?.subtotal || "Subtotal"}</span>
                                    <span className="font-semibold text-slate-800">
                                        {apiCartData ? `€${(parseInt(apiCartData.totals?.total_items, 10) / (10 ** apiCartData.totals?.currency_minor_unit)).toFixed(2)}` : '€0.00'}
                                    </span>
                                </div>

                                {/* Shipping options */}
                                <div className={`space-y-1.5 py-3 border-t border-slate-100 ${isCartLoading ? 'opacity-50 pointer-events-none' : ''}`}>
                                    {apiCartData?.shipping_rates?.[0]?.shipping_rates?.map((opt: any) => {
                                        const getShippingImage = (methodName: string) => {
                                            const name = methodName.toLowerCase();
                                            if (name.includes('dhl')) return { src: '/ship/dhl.svg', width: 72, height: 16 };
                                            if (name.includes('post')) return { src: '/ship/post.svg', width: 24, height: 24 };
                                            return { src: '/ship/own.svg', width: 20, height: 20 }; // default image
                                        };

                                        const shippingImg = getShippingImage(opt.name);

                                        return (
                                            <label
                                                key={opt.rate_id}
                                                onClick={() => setShippingMethod(opt.rate_id)}
                                                className="flex items-center gap-2.5 cursor-pointer py-1"
                                            >
                                                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${shippingMethod === opt.rate_id ? "border-[#2e3b84]" : "border-slate-300"
                                                    }`}>
                                                    {shippingMethod === opt.rate_id && (
                                                        <div className="w-2 h-2 rounded-full bg-[#2e3b84]" />
                                                    )}
                                                </div>
                                                <input type="radio" name="shipping_ui" value={opt.rate_id} checked={shippingMethod === opt.rate_id} onChange={() => setShippingMethod(opt.rate_id)} className="sr-only" />
                                                <Image
                                                    src={shippingImg.src}
                                                    alt={opt.name}
                                                    width={shippingImg.width}
                                                    height={shippingImg.height}
                                                    className="object-contain"
                                                />
                                                <span className="text-xs text-slate-700 font-medium">
                                                    {opt.name} {opt.price !== "0" && `(€${(parseInt(opt.price, 10) / 100).toFixed(2)})`}
                                                </span>
                                            </label>
                                        );
                                    })}
                                    {(!apiCartData?.shipping_rates || apiCartData.shipping_rates.length === 0 || apiCartData.shipping_rates[0]?.shipping_rates?.length === 0) && (
                                        <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded-md">
                                            {((billingOption === "same" ? formDataVal.address_1 && formDataVal.postcode && formDataVal.city : formDataVal.billing_address_1 && formDataVal.billing_postcode && formDataVal.billing_city))
                                                ? (t?.noShippingOptions || "No shipping options available for this address. Please check your address.")
                                                : (t?.enterAddressShipping || "Please enter an address to view shipping options.")}
                                        </p>
                                    )}
                                </div>

                                {/* Totals breakdown with transparent bill components */}
                                <div className="space-y-2 py-4 border-t border-slate-100 text-sm relative">
                                    {isCartLoading && (
                                        <div className="absolute inset-0 bg-white/60 flex items-center justify-center backdrop-blur-[1px] z-10">
                                            <Loader2 className="animate-spin text-[#2e3b84]" size={20} />
                                        </div>
                                    )}
                                    <div className="flex justify-between text-slate-600">
                                        <span>{t?.totalExcl || "Total (excl VAT)"}</span>
                                        <span>
                                            {apiCartData ? `€${((parseInt(apiCartData.totals?.total_price, 10) - parseInt(apiCartData.totals?.total_tax, 10)) / (10 ** apiCartData.totals?.currency_minor_unit)).toFixed(2)}` : '€0.00'}
                                        </span>
                                    </div>
                                    {/* Coupon / discount breakdown */}
                                    {apiCartData?.coupons && apiCartData.coupons.length > 0 ? (
                                        apiCartData.coupons.map((coupon: any) => (
                                            <div key={coupon.code} className="flex justify-between text-slate-600">
                                                <span className="flex items-center gap-2">
                                                    {dict?.cart?.couponCode || "Coupon"}: <span className="uppercase font-medium text-green-600">{coupon.code}</span>
                                                </span>
                                                <span className="text-green-600">
                                                    -€{(
                                                        parseInt(coupon.totals.total_discount, 10) /
                                                        10 ** apiCartData.totals.currency_minor_unit
                                                    ).toFixed(2)}
                                                </span>
                                            </div>
                                        ))
                                    ) : (
                                        /* Fallback to generic discount total if no individual coupons found but discount > 0 */
                                        apiCartData?.totals?.total_discount &&
                                        parseInt(apiCartData.totals.total_discount, 10) > 0 && (
                                            <div className="flex justify-between text-slate-600">
                                                <span>{t?.subtotal || "Discounts"}</span>
                                                <span className="text-green-600">
                                                    -€{(
                                                        parseInt(apiCartData.totals.total_discount, 10) /
                                                        10 ** apiCartData.totals.currency_minor_unit
                                                    ).toFixed(2)}
                                                </span>
                                            </div>
                                        )
                                    )}
                                    <div className="flex justify-between text-slate-600">
                                        <span>{t?.vat || "VAT"}</span>
                                        <span>
                                            {apiCartData ? `€${(parseInt(apiCartData.totals?.total_tax, 10) / (10 ** apiCartData.totals?.currency_minor_unit)).toFixed(2)}` : '€0.00'}
                                        </span>
                                    </div>
                                    {/* Additional fees if present */}
                                    {apiCartData?.totals?.total_fees &&
                                        parseInt(apiCartData.totals.total_fees, 10) > 0 && (
                                            <div className="flex justify-between text-slate-600">
                                                <span>Fees</span>
                                                <span>
                                                    €{(
                                                        parseInt(apiCartData.totals.total_fees, 10) /
                                                        10 ** apiCartData.totals.currency_minor_unit
                                                    ).toFixed(2)}
                                                </span>
                                            </div>
                                        )}
                                    <div className="flex justify-between text-slate-600">
                                        <span>{t?.shipping || "Shipping"}</span>
                                        <span>
                                            {apiCartData?.totals?.total_shipping ? `€${(parseInt(apiCartData.totals.total_shipping, 10) / (10 ** apiCartData.totals?.currency_minor_unit)).toFixed(2)}` : (t?.free || 'Free / Not set')}
                                        </span>
                                    </div>
                                    <div className="flex justify-between font-bold text-slate-900 text-base pt-2 border-t border-slate-100">
                                        <span>{t?.totalIncl || "Total (incl btw)"}</span>
                                        <span>
                                            {apiCartData ? `€${(parseInt(apiCartData.totals?.total_price, 10) / (10 ** apiCartData.totals?.currency_minor_unit)).toFixed(2)}` : '€0.00'}
                                        </span>
                                    </div>
                                </div>

                                {/* Error */}
                                {error && (
                                    <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 mb-4 text-xs">
                                        <AlertCircle size={14} className="shrink-0 mt-0.5" />
                                        <span>{error}</span>
                                    </div>
                                )}

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={isPending || !canSubmit}
                                    className="w-full bg-[#2e3b84] hover:bg-[#232d66] disabled:opacity-60 text-white font-medium py-3.5 rounded-lg text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                                >
                                    {isPending ? (
                                        <>
                                            <Loader2 size={15} className="animate-spin" />
                                            {t?.placingOrder || "Placing Order…"}
                                        </>
                                    ) : (
                                        t?.proceedToCheckout || "Proceed to checkout"
                                    )}
                                </button>

                                {/* Checkboxes */}
                                <div className="mt-4 space-y-2">
                                    <label 
                                        onClick={() => setAcceptTerms(!acceptTerms)}
                                        className="flex items-start gap-2.5 cursor-pointer"
                                    >
                                        <div
                                            className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center mt-0.5 transition-colors ${acceptTerms ? "border-[#2e3b84] bg-[#2e3b84]" : "border-slate-300"
                                                }`}
                                        >
                                            {acceptTerms && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                                        </div>
                                        <span className="text-[11px] text-slate-500 leading-tight">
                                            {t?.acceptTerms || "I accept terms and condition, terms of service"}
                                        </span>
                                    </label>

                                    <label 
                                        onClick={() => setAcceptNewsletter(!acceptNewsletter)}
                                        className="flex items-start gap-2.5 cursor-pointer"
                                    >
                                        <div
                                            className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center mt-0.5 transition-colors ${acceptNewsletter ? "border-[#2e3b84] bg-[#2e3b84]" : "border-slate-300"
                                                }`}
                                        >
                                            {acceptNewsletter && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                                        </div>
                                        <span className="text-[11px] text-slate-500 leading-tight">
                                            {t?.acceptNewsletter || "I accept subscribing to newsletter"}
                                        </span>
                                    </label>
                                </div>
                            </div>

                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
