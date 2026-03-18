'use client';

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Customer } from "@/lib/api/types";
import { useParams } from "next/navigation";

interface Dictionary {
    account?: {
        address?: {
            billingAddress?: string;
            shippingAddress?: string;
            noAddress?: string;
            editAddress?: string;
        };
    };
}

interface AddressCardProps {
    address?: Customer['billing'] | Customer['shipping'];
    title?: string;
    editLink?: string;
}

const AddressCard = ({ address, title, editLink = "/my-account/edit-address" }: AddressCardProps) => {
    const params = useParams();
    const lang = (params?.locale as string) || 'en';
    const [dict, setDict] = useState<Dictionary>({});

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    const t = dict?.account?.address;
    
    let displayTitle = title;
    if (title === "Billing Address" && t?.billingAddress) {
        displayTitle = t.billingAddress;
    } else if (title === "Shipping Address" && t?.shippingAddress) {
        displayTitle = t.shippingAddress;
    } else if (!title) {
        displayTitle = t?.billingAddress || "Billing Address";
    }
    const hasAddress = address && (address.address_1 || address.city);

    return (
        <div className="bg-white rounded-[8px] shadow-sm border border-border p-6 h-full flex flex-col">
            <div className="mb-4">
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-2">
                    {displayTitle}
                </h3>
                {hasAddress ? (
                    <>
                        <h4 className="text-lg font-bold text-foreground">
                            {[address.first_name, address.last_name].filter(Boolean).join(" ")}
                        </h4>
                        <p className="text-muted-foreground text-sm mt-1">
                            {[address.address_1, address.address_2, address.city, address.state, address.postcode, address.country]
                                .filter(Boolean)
                                .join(", ")}
                        </p>
                        {/* Type assertions needed since 'email' and 'phone' only exist on billing address, but we use a union type */}
                        {'email' in address && address.email && (
                            <p className="text-foreground text-sm mt-3">{address.email}</p>
                        )}
                        {'phone' in address && address.phone && (
                            <p className="text-foreground text-sm mt-1">{address.phone}</p>
                        )}
                    </>
                ) : (
                    <p className="text-muted-foreground text-sm">{t?.noAddress || "No address set."}</p>
                )}
            </div>
            <div className="mt-auto pt-4">
                <Link
                    href={editLink}
                    className="text-[#263586] font-medium hover:underline"
                >
                    {t?.editAddress || "Edit Address"}
                </Link>
            </div>
        </div>
    );
};

export default AddressCard;
