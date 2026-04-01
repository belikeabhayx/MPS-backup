import React, { Suspense } from "react";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import AccountSidebar from "@/components/account/AccountSidebar";
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from "@/components/footer/footer";
import { getLanguage } from "@/lib/api/language";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { OrderDetailPageSkeleton } from "../../loading";
import { getOrderById, type OrderBilling, type OrderShipping } from "@/lib/api/orders";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { ChevronLeft, Package, MapPin, CreditCard, Tag, Truck, ExternalLink, Calendar } from "lucide-react";

// ─── Status Badge ─────────────────────────────────────────────────────────────

const STATUS_MAP: Record<string, { className: string }> = {
    pending: { className: "bg-yellow-100 text-yellow-800" },
    processing: { className: "bg-blue-100 text-blue-800" },
    "on-hold": { className: "bg-orange-100 text-orange-800" },
    completed: { className: "bg-green-100 text-green-800" },
    cancelled: { className: "bg-red-100 text-red-800" },
    refunded: { className: "bg-purple-100 text-purple-800" },
    failed: { className: "bg-red-100 text-red-800" },
    trash: { className: "bg-gray-100 text-gray-600" },
};

function StatusBadge({ status, dict }: { status: string; dict: any }) {
    const s = STATUS_MAP[status] ?? { className: "bg-gray-100 text-gray-600" };
    const label = dict.account?.orderStatus?.[status.toLowerCase()] || status;
    return (
        <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold capitalize ${s.className}`}
        >
            {label}
        </span>
    );
}

// ─── Section Card ─────────────────────────────────────────────────────────────

function SectionCard({
    icon,
    title,
    children,
}: {
    icon: React.ReactNode;
    title: string;
    children: React.ReactNode;
}) {
    return (
        <div className="bg-white rounded-lg border border-border shadow-sm">
            <div className="flex items-center gap-2 px-6 py-4 border-b border-border">
                <span className="text-muted-foreground">{icon}</span>
                <h3 className="font-semibold text-foreground text-sm">{title}</h3>
            </div>
            <div className="px-6 py-4">{children}</div>
        </div>
    );
}

// ─── Address Block ────────────────────────────────────────────────────────────

function AddressBlock({ address }: { address: OrderBilling | OrderShipping }) {
    const parts = [
        [address.first_name, address.last_name].filter(Boolean).join(" "),
        address.company,
        address.address_1,
        address.address_2,
        [address.city, address.state, address.postcode].filter(Boolean).join(", "),
        address.country,
        "email" in address ? address.email : undefined,
        "phone" in address ? address.phone : undefined,
    ].filter(Boolean);

    return (
        <address className="not-italic text-sm text-muted-foreground space-y-0.5 leading-relaxed">
            {parts.map((line, i) => (
                <p key={i}>{line}</p>
            ))}
        </address>
    );
}

// Static layout components
const StaticHeader = () => {
    return (
        <>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
        </>
    );
};

const StaticFooter = () => {
    return <NormalFooter />;
};

const NavMenuSection = async () => {
    const currentLang = await getLanguage();
    const menuItems = await getDynamicNavMenu(currentLang);
    
    return (
        <div className="hidden md:block">
            <NavMenu items={menuItems} currentLang={currentLang} />
        </div>
    );
};

// ─── Page ─────────────────────────────────────────────────────────────────────

interface Props {
    params: Promise<{ id: string; locale: string }>;
}

const OrderDetailContent = async ({ id, locale }: { id: string; locale: string }) => {
    const { getAuthSession } = await import("@/lib/auth");
    
    const session = await getAuthSession();
    if (!session) {
        const { redirect } = await import("next/navigation");
        redirect("/login");
    }

    const dict = await getDictionary(locale);
    const od = dict.account.orderDetails;

    const orderId = Number(id);
    if (isNaN(orderId)) notFound();

    const order = await getOrderById(orderId, locale);
    if (!order) notFound();

    // Format helpers
    const fmt = (amount: string) =>
        `${order.currency_symbol || order.currency}${parseFloat(amount).toFixed(2)}`;

    const formattedDate = new Date(order.date_created).toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    const rawShippingTitle = order.shipping_lines?.[0]?.method_title ?? "Standard Shipping";
    // Strip plugin suffix like ":14" and title-case it
    const shippingMethodRaw = rawShippingTitle
        .replace(/:[0-9]+$/, "")
        .replace(/_/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .trim() || "Standard Shipping";
        
    const shippingMethodText = shippingMethodRaw === "Free shipping" ? od.freeShipping : shippingMethodRaw;
    const shippingTotal = order.shipping_lines?.[0]?.total ?? order.shipping_total;

    // Real tax label from API (e.g. "VAT (21%)")
    const taxLine = order.tax_lines?.[0];
    const taxLabelApi = taxLine ? `${taxLine.label}` : "Tax";
    const taxLabel = od.taxTitle ? od.taxTitle.replace("{label}", taxLabelApi) : taxLabelApi;

    const fmtDate = (d: string | null) =>
        d ? new Date(d).toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" }) : null;

    return (
        <>
            <div className="container mx-auto max-w-7xl mb-24">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Main Content */}
                    <div className="flex-1 space-y-6">
                        {/* Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                            <div>
                                <Link
                                    href="/my-account/orders"
                                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                    {od.backToOrders}
                                </Link>
                                <h1 className="text-2xl font-bold text-foreground">
                                    {od.orderNumber.replace("{number}", (order.number || order.id).toString())}
                                </h1>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="h-3.5 w-3.5" />
                                        {od.placed.replace("{date}", formattedDate)}
                                    </span>
                                    {fmtDate(order.date_paid) && (
                                        <span className="flex items-center gap-1">
                                            <Calendar className="h-3.5 w-3.5" />
                                            {od.paid.replace("{date}", fmtDate(order.date_paid)!)}
                                        </span>
                                    )}
                                    {fmtDate(order.date_completed) && (
                                        <span className="flex items-center gap-1">
                                            <Calendar className="h-3.5 w-3.5" />
                                            {od.completedDate ? od.completedDate.replace("{date}", fmtDate(order.date_completed)!) : `Completed ${fmtDate(order.date_completed)}`}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <StatusBadge status={order.status} dict={dict} />
                                {order.needs_payment && order.payment_url && (
                                    <a
                                        href={order.payment_url}
                                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                                    >
                                        {od.payNow} <ExternalLink className="h-3 w-3" />
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Order Items */}
                        <SectionCard icon={<Package className="h-4 w-4" />} title={od.orderItems}>
                            <div className="divide-y divide-border -mx-2">
                                {order.line_items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-start gap-4 py-3 px-2"
                                    >
                                        {/* Product image or placeholder */}
                                        <div className="h-16 w-16 rounded-md border border-border bg-muted overflow-hidden shrink-0">
                                            {item.image?.src ? (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img
                                                    src={item.image.src}
                                                    alt={item.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="h-full w-full flex items-center justify-center text-muted-foreground">
                                                    <Package className="h-6 w-6" />
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-sm text-foreground line-clamp-2">
                                                {item.name}
                                            </p>
                                            {item.meta_data
                                                ?.filter((m) => !m.key.startsWith("_"))
                                                .map((m) => (
                                                    <p key={m.key} className="text-xs text-muted-foreground mt-0.5">
                                                        {m.display_key}: {m.display_value}
                                                    </p>
                                                ))}
                                            {item.sku && (
                                                <p className="text-xs text-muted-foreground mt-0.5">{od.sku} {item.sku}</p>
                                            )}
                                        </div>

                                        <div className="text-right shrink-0">
                                            <p className="text-sm font-medium text-foreground">{fmt(item.total)}</p>
                                            <p className="text-xs text-muted-foreground mt-0.5">
                                                {item.quantity} × {fmt((item.price ?? parseFloat(item.total) / item.quantity).toString())}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Order totals */}
                            <div className="mt-4 pt-4 border-t border-border space-y-2 text-sm">
                                <div className="flex justify-between text-muted-foreground">
                                    <span>{od.subtotal}</span>
                                    <span>{fmt(order.line_items.reduce((sum, item) => sum + parseFloat(item.subtotal ?? item.total), 0).toFixed(2))}</span>
                                </div>
                                {parseFloat(order.discount_total || "0") > 0 && (
                                    <div className="flex justify-between text-green-600">
                                        <span>{od.discount}</span>
                                        <span>−{fmt(order.discount_total)}</span>
                                    </div>
                                )}
                                {order.coupon_lines?.map((c) => (
                                    <div key={c.id} className="flex justify-between text-green-600 text-xs">
                                        <span className="flex items-center gap-1">
                                            <Tag className="h-3 w-3" /> {od.coupon.replace("{code}", c.code || "")}
                                        </span>
                                        <span>−{fmt(c.discount)}</span>
                                    </div>
                                ))}
                                <div className="flex justify-between text-muted-foreground">
                                    <span>{od.shipping}</span>
                                    <span>{parseFloat(shippingTotal) === 0 ? od.free : fmt(shippingTotal)}</span>
                                </div>
                                {parseFloat(order.total_tax || "0") > 0 && (
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>{taxLabel}</span>
                                        <span>{fmt(order.total_tax)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between font-semibold text-foreground pt-2 border-t border-border">
                                    <span>{od.total}</span>
                                    <span>{fmt(order.total)}</span>
                                </div>
                            </div>
                        </SectionCard>

                        {/* Two-column: Addresses + Payment */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {/* Billing Address */}
                            <SectionCard icon={<MapPin className="h-4 w-4" />} title={od.billingAddress}>
                                <AddressBlock address={order.billing} />
                            </SectionCard>

                            {/* Shipping Address */}
                            <SectionCard icon={<Truck className="h-4 w-4" />} title={od.shippingAddress}>
                                {order.shipping?.address_1 ? (
                                    <AddressBlock address={order.shipping} />
                                ) : (
                                    <p className="text-sm text-muted-foreground">{od.sameAsBilling}</p>
                                )}
                            </SectionCard>
                        </div>

                        {/* Payment + Shipping Method */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <SectionCard icon={<CreditCard className="h-4 w-4" />} title={od.paymentMethod}>
                                <p className="text-sm text-foreground font-medium">
                                    {order.payment_method_title || order.payment_method}
                                </p>
                                {order.transaction_id && (
                                    <p className="text-xs text-muted-foreground mt-1">{od.txnId.replace("{id}", order.transaction_id)}</p>
                                )}
                            </SectionCard>

                            <SectionCard icon={<Truck className="h-4 w-4" />} title={od.shippingMethod}>
                                <p className="text-sm text-foreground font-medium">{shippingMethodText}</p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    {parseFloat(shippingTotal) === 0 ? od.freeShipping : fmt(shippingTotal)}
                                </p>
                            </SectionCard>
                        </div>

                        {/* Customer Note */}
                        {order.customer_note && (
                            <SectionCard icon={<Tag className="h-4 w-4" />} title={od.orderNote}>
                                <p className="text-sm text-muted-foreground">{order.customer_note}</p>
                            </SectionCard>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

const OrderDetailPage = async ({ params }: Props) => {
    const { id, locale } = await params;
    
    return (
        <>
            <StaticHeader />
            <NavMenuSection />
            <div className="container mx-auto max-w-7xl px-4 py-8 lg:py-14 xl:py-8 mb-24">
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="w-full md:w-64 shrink-0">
                        <AccountSidebar />
                    </div>
                    <div className="flex-1">
                        <Suspense fallback={<OrderDetailPageSkeleton />}>
                            <OrderDetailContent id={id} locale={locale} />
                        </Suspense>
                    </div>
                </div>
            </div>
            <StaticFooter />
        </>
    );
};

export default OrderDetailPage;
