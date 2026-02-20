import React from "react";
import Link from "next/link";
import { Customer } from "@/lib/api/types";

interface AddressCardProps {
    address?: Customer['billing'] | Customer['shipping'];
    title?: string;
    editLink?: string;
}

const AddressCard = ({ address, title = "Billing Address", editLink = "/my-account/edit-address" }: AddressCardProps) => {
    const hasAddress = address && (address.address_1 || address.city);

    return (
        <div className="bg-white rounded-lg shadow-sm border border-border p-6 h-full flex flex-col">
            <div className="mb-4">
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-2">
                    {title}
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
                    <p className="text-muted-foreground text-sm">No address set.</p>
                )}
            </div>
            <div className="mt-auto pt-4">
                <Link
                    href={editLink}
                    className="text-primary font-medium hover:underline"
                >
                    Edit Address
                </Link>
            </div>
        </div>
    );
};

export default AddressCard;
