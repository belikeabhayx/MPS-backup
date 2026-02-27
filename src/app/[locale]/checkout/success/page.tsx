import Link from "next/link";
import { CheckCircle2, Package, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/navbar/navbar";
import UpperStrip from "@/components/navbar/upperStrip";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from "@/components/footer/footer";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { getLanguage } from "@/lib/api/language";
import { getDictionary } from "@/lib/i18n-utils";

interface Props {
    searchParams: Promise<{ order_id?: string; payment_method?: string }>;
}

// Offline/manual payment methods that require bank transfer instructions
const OFFLINE_METHODS = ['bacs', 'cheque', 'cod'];

export default async function CheckoutSuccessPage({ searchParams }: Props) {
    const params = await searchParams;
    const orderId = params.order_id;
    // Fix #5: Read payment_method from URL to conditionally show bank transfer instructions
    const paymentMethod = params.payment_method ?? 'bacs';
    const isOfflinePayment = OFFLINE_METHODS.includes(paymentMethod);

    const currentLang = await getLanguage();
    const menuItems = await getDynamicNavMenu(currentLang);
    const dict = await getDictionary(currentLang);

    return (
        <>
            <div className="hidden md:block"><UpperStrip /></div>
            <Navbar />
            <div className="hidden md:block"><NavMenu items={menuItems} currentLang={currentLang} /></div>

            <div className="container max-w-2xl mx-auto px-4 py-16 text-center">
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
                    </div>
                )}

                {/* Fix #5: Only show bank transfer instructions for offline (bacs/cheque) payments.
                    Mollie customers who land here have already paid online and don't need these. */}
                {isOfflinePayment && (
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-8 text-left text-sm text-blue-800">
                        <p className="font-semibold mb-1">🏦 {dict.checkout?.paymentInstructions || "Payment Instructions"}</p>
                        <p>
                            {dict.checkout?.bankTransferInstructions?.replace('{orderId}', `#${orderId}`) || `Please make a bank transfer using your order number #${orderId} as the payment reference. Your order will be dispatched once payment is confirmed.`}
                        </p>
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
