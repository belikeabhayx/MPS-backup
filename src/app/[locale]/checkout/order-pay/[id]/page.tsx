import Link from "next/link";
import { AlertCircle, ArrowRight, RotateCcw } from "lucide-react";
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
    searchParams: Promise<{ key?: string; pay_for_order?: string }>;
}

export default async function OrderPayPage({ params, searchParams }: Props) {
    const { id } = await params;
    const { key } = await searchParams;

    const orderId = parseInt(id, 10);

    const currentLang = await getLanguage();
    const [menuItems, dict, order] = await Promise.all([
        getDynamicNavMenu(currentLang),
        getDictionary(currentLang),
        !isNaN(orderId) ? getOrderById(orderId, currentLang) : Promise.resolve(null),
    ]);

    // The order's payment_url points to the WooCommerce payment page.
    // We use it to let the user retry the payment.
    const retryPaymentUrl = order?.payment_url || null;

    return (
        <>
            <div className="hidden md:block"><UpperStrip /></div>
            <Navbar />
            <div className="hidden md:block"><NavMenu items={menuItems} currentLang={currentLang} /></div>

            <div className="container max-w-2xl mx-auto px-4 py-16 text-center">
                <div className="flex justify-center mb-6">
                    <div className="bg-red-100 rounded-full p-5">
                        <AlertCircle size={56} className="text-red-500" />
                    </div>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3">
                    {dict.checkout?.paymentFailed || "Payment Failed"}
                </h1>
                <p className="text-slate-500 mb-8 text-base max-w-md mx-auto">
                    {dict.checkout?.paymentFailedDesc || "Your payment could not be processed. Please try again or choose a different payment method."}
                </p>

                {/* Order details card */}
                {orderId && (
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-8 text-left">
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
                        {order?.status && (
                            <div className="flex justify-between items-center text-sm mt-2 pt-2 border-t border-slate-100">
                                <span className="text-slate-500">{dict.orderDetails?.status || "Status"}</span>
                                <span className="font-medium text-red-500 capitalize">{order.status}</span>
                            </div>
                        )}
                    </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    {retryPaymentUrl ? (
                        <a href={retryPaymentUrl}>
                            <Button className="bg-[#2e3b84] hover:bg-[#232d66] flex items-center gap-2">
                                <RotateCcw size={16} />
                                {dict.checkout?.retryPayment || "Retry Payment"}
                            </Button>
                        </a>
                    ) : (
                        <Link href="/checkout">
                            <Button className="bg-[#2e3b84] hover:bg-[#232d66] flex items-center gap-2">
                                <RotateCcw size={16} />
                                {dict.checkout?.backToCheckout || "Back to Checkout"}
                            </Button>
                        </Link>
                    )}
                    <Link href="/">
                        <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                            {dict.checkout?.continueShopping || "Continue Shopping"}
                            <ArrowRight size={16} />
                        </Button>
                    </Link>
                </div>
            </div>

            <NormalFooter />
        </>
    );
}
