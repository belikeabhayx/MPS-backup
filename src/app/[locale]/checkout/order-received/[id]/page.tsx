import Link from "next/link";
import { CheckCircle2, Clock, Package, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/navbar/navbar";
import UpperStrip from "@/components/navbar/upperStrip";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from "@/components/footer/footer";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { getLanguage } from "@/lib/api/language";
import { getDictionary } from "@/lib/i18n-utils";
import { getOrderById } from "@/lib/api/orders";

interface Props {
    params: Promise<{ id: string; locale: string }>;
    searchParams: Promise<{ key?: string; utm_nooverride?: string }>;
}

export default async function OrderReceivedPage({ params, searchParams }: Props) {
    const { id, locale } = await params;
    const { key } = await searchParams;

    const orderId = parseInt(id, 10);

    const currentLang = await getLanguage();
    const [menuItems, dict, order] = await Promise.all([
        getDynamicNavMenu(currentLang),
        getDictionary(currentLang),
        !isNaN(orderId) ? getOrderById(orderId, currentLang) : Promise.resolve(null),
    ]);

    // Determine payment status from order
    const status = order?.status ?? "processing";
    const isPending = status === "pending" || status === "on-hold";
    const isFailed = status === "failed" || status === "cancelled";

    // If payment failed/cancelled, redirect logic should have sent them to order-pay.
    // We still handle it gracefully here.

    return (
        <>
            <div className="hidden md:block"><UpperStrip /></div>
            <Navbar />
            <div className="hidden md:block"><NavMenu items={menuItems} currentLang={currentLang} /></div>

            <div className="container max-w-2xl mx-auto px-4 py-16 text-center">
                {isFailed ? (
                    /* Failed / Cancelled state */
                    <>
                        <div className="flex justify-center mb-6">
                            <div className="bg-red-100 rounded-full p-5">
                                <svg className="w-14 h-14 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </div>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3">
                            {dict.checkout?.paymentFailed || "Payment Failed"}
                        </h1>
                        <p className="text-slate-500 mb-8 text-base max-w-md mx-auto">
                            {dict.checkout?.paymentFailedDesc || "Your payment could not be processed. Please try again or choose a different payment method."}
                        </p>
                        {orderId && key && (
                            <div className="mb-8">
                                <a
                                    href={`/checkout/order-pay/${orderId}/?pay_for_order=true&key=${key}`}
                                    className="inline-flex items-center gap-2 bg-[#2e3b84] hover:bg-[#232d66] text-white font-medium px-6 py-3 rounded-lg transition-colors"
                                >
                                    {dict.checkout?.retryPayment || "Retry Payment"}
                                    <ArrowRight size={16} />
                                </a>
                            </div>
                        )}
                    </>
                ) : isPending ? (
                    /* Pending / Open state */
                    <>
                        <div className="flex justify-center mb-6">
                            <div className="bg-amber-100 rounded-full p-5">
                                <Clock size={56} className="text-amber-500" />
                            </div>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3">
                            {dict.checkout?.paymentPending || "Payment Pending"}
                        </h1>
                        <p className="text-slate-500 mb-8 text-base max-w-md mx-auto">
                            {dict.checkout?.paymentPendingDesc || "Your payment is being processed. We'll send you an email confirmation once it's complete."}
                        </p>
                    </>
                ) : (
                    /* Paid / Successful state */
                    <>
                        <div className="flex justify-center mb-6">
                            <div className="bg-green-100 rounded-full p-5">
                                <CheckCircle2 size={56} className="text-green-500" />
                            </div>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3">
                            {dict.checkout?.orderPlaced || "Order Placed Successfully!"}
                        </h1>
                        <p className="text-slate-500 mb-8 text-base max-w-md mx-auto">
                            {dict.checkout?.orderReceived || "Thank you for your order. We've received it and will begin processing shortly."}
                        </p>
                    </>
                )}

                {/* Order details card */}
                {orderId && (
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-8 text-left">
                        <div className="flex items-center gap-3 mb-4">
                            <Package size={20} className="text-[#2e3b84]" />
                            <h2 className="font-semibold text-slate-700">{dict.checkout?.orderDetails || "Order Details"}</h2>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-500">{dict.checkout?.orderNumber || "Order Number"}</span>
                            <span className="font-bold text-slate-800 text-base">#{orderId}</span>
                        </div>
                        {order?.total && (
                            <div className="flex justify-between items-center text-sm mt-2 pt-2 border-t border-slate-100">
                                <span className="text-slate-500">{dict.checkout?.totalIncl || "Total"}</span>
                                <span className="font-bold text-slate-800">
                                    {order.currency_symbol}{order.total}
                                </span>
                            </div>
                        )}
                    </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/">
                        <Button className="bg-[#2e3b84] hover:bg-[#232d66] flex items-center gap-2">
                            {dict.checkout?.continueShopping || "Continue Shopping"}
                            <ArrowRight size={16} />
                        </Button>
                    </Link>
                    <Link href="/my-account">
                        <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50">
                            {dict.checkout?.viewMyOrders || "View My Orders"}
                        </Button>
                    </Link>
                </div>
            </div>

            <NormalFooter />
        </>
    );
}
