"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Customer } from "@/lib/api/types";
import { updateAddress } from "../../app/[locale]/(auth)/my-account/edit-address/actions";
import { useParams } from "next/navigation";

interface Dictionary {
    account?: {
        address?: {
            billingAddress?: string;
            shippingAddress?: string;
            firstName?: string;
            lastName?: string;
            companyName?: string;
            country?: string;
            streetAddress?: string;
            houseNumber?: string;
            apartment?: string;
            city?: string;
            state?: string;
            postcode?: string;
            phone?: string;
            email?: string;
            saveChanges?: string;
            saving?: string;
        };
    };
}

// Define the validation schema
const addressFormSchema = z.object({
    billing: z.object({
        first_name: z.string().min(1, "First name is required"),
        last_name: z.string().min(1, "Last name is required"),
        company: z.string(),
        country: z.string().min(1, "Country is required"),
        address_1: z.string().min(1, "Street address is required"),
        address_2: z.string(),
        city: z.string().min(1, "City is required"),
        state: z.string().min(1, "State is required"),
        postcode: z.string().min(1, "Postcode / ZIP is required"),
        phone: z.string().min(1, "Phone is required"),
        email: z.string().email("Invalid email address"),
    }),
    shipping: z.object({
        first_name: z.string().min(1, "First name is required"),
        last_name: z.string().min(1, "Last name is required"),
        company: z.string(),
        country: z.string().min(1, "Country is required"),
        address_1: z.string().min(1, "Street address is required"),
        address_2: z.string(),
        city: z.string().min(1, "City is required"),
        state: z.string().min(1, "State is required"),
        postcode: z.string().min(1, "Postcode / ZIP is required"),
    }),
});

type AddressFormValues = z.infer<typeof addressFormSchema>;

interface EditAddressFormProps {
    customer: Customer | null;
}

export default function EditAddressForm({ customer }: EditAddressFormProps) {
    const [serverState, setServerState] = useState<{ success: boolean; message: string } | null>(null);
    const params = useParams();
    const lang = (params?.locale as string) || 'en';
    const [dict, setDict] = useState<Dictionary>({});

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    const t = dict?.account?.address;

    const form = useForm<AddressFormValues>({
        resolver: zodResolver(addressFormSchema),
        defaultValues: {
            billing: {
                first_name: customer?.billing?.first_name || customer?.first_name || "",
                last_name: customer?.billing?.last_name || customer?.last_name || "",
                company: customer?.billing?.company || "",
                country: customer?.billing?.country || "",
                address_1: customer?.billing?.address_1 || "",
                address_2: customer?.billing?.address_2 || "",
                city: customer?.billing?.city || "",
                state: customer?.billing?.state || "",
                postcode: customer?.billing?.postcode || "",
                phone: customer?.billing?.phone || "",
                email: customer?.billing?.email || customer?.email || "",
            },
            shipping: {
                first_name: customer?.shipping?.first_name || customer?.first_name || "",
                last_name: customer?.shipping?.last_name || customer?.last_name || "",
                company: customer?.shipping?.company || "",
                country: customer?.shipping?.country || "",
                address_1: customer?.shipping?.address_1 || "",
                address_2: customer?.shipping?.address_2 || "",
                city: customer?.shipping?.city || "",
                state: customer?.shipping?.state || "",
                postcode: customer?.shipping?.postcode || "",
            },
        },
    });

    const { register, handleSubmit, formState: { errors, isSubmitting } } = form;

    async function onSubmit(data: AddressFormValues) {
        setServerState(null);
        const result = await updateAddress(null, data);
        setServerState(result);
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-4xl">
            {serverState && (
                <div className={`p-4 rounded-md ${serverState.success ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                    {serverState.message}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Billing Address */}
                <div className="space-y-6">
                    <h3 className="text-xl font-bold text-gray-900 border-b pb-2">{t?.billingAddress || "Billing address"}</h3>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">{t?.firstName || "First name"} <span className="text-red-500">*</span></label>
                            <Input {...register("billing.first_name")} className={errors.billing?.first_name ? "border-red-500" : ""} />
                            {errors.billing?.first_name && <p className="text-xs text-red-500">{errors.billing.first_name.message}</p>}
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">{t?.lastName || "Last name"} <span className="text-red-500">*</span></label>
                            <Input {...register("billing.last_name")} className={errors.billing?.last_name ? "border-red-500" : ""} />
                            {errors.billing?.last_name && <p className="text-xs text-red-500">{errors.billing.last_name.message}</p>}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.companyName || "Company name (optional)"}</label>
                        <Input {...register("billing.company")} />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.country || "Country / Region"} <span className="text-red-500">*</span></label>
                        <Input {...register("billing.country")} className={errors.billing?.country ? "border-red-500" : ""} />
                        {errors.billing?.country && <p className="text-xs text-red-500">{errors.billing.country.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.streetAddress || "Street address"} <span className="text-red-500">*</span></label>
                        <Input {...register("billing.address_1")} placeholder={t?.houseNumber || "House number and street name"} className={`mb-2 ${errors.billing?.address_1 ? "border-red-500" : ""}`} />
                        {errors.billing?.address_1 && <p className="text-xs text-red-500 mb-2">{errors.billing.address_1.message}</p>}
                        <Input {...register("billing.address_2")} placeholder={t?.apartment || "Apartment, suite, unit, etc. (optional)"} />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.city || "Town / City"} <span className="text-red-500">*</span></label>
                        <Input {...register("billing.city")} className={errors.billing?.city ? "border-red-500" : ""} />
                        {errors.billing?.city && <p className="text-xs text-red-500">{errors.billing.city.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.state || "State / County"} <span className="text-red-500">*</span></label>
                        <Input {...register("billing.state")} className={errors.billing?.state ? "border-red-500" : ""} />
                        {errors.billing?.state && <p className="text-xs text-red-500">{errors.billing.state.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.postcode || "Postcode / ZIP"} <span className="text-red-500">*</span></label>
                        <Input {...register("billing.postcode")} className={errors.billing?.postcode ? "border-red-500" : ""} />
                        {errors.billing?.postcode && <p className="text-xs text-red-500">{errors.billing.postcode.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.phone || "Phone"} <span className="text-red-500">*</span></label>
                        <Input {...register("billing.phone")} className={errors.billing?.phone ? "border-red-500" : ""} />
                        {errors.billing?.phone && <p className="text-xs text-red-500">{errors.billing.phone.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.email || "Email address"} <span className="text-red-500">*</span></label>
                        <Input type="email" {...register("billing.email")} className={errors.billing?.email ? "border-red-500" : ""} />
                        {errors.billing?.email && <p className="text-xs text-red-500">{errors.billing.email.message}</p>}
                    </div>
                </div>

                {/* Shipping Address */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between border-b pb-2">
                        <h3 className="text-xl font-bold text-gray-900">{t?.shippingAddress || "Shipping address"}</h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">{t?.firstName || "First name"} <span className="text-red-500">*</span></label>
                            <Input {...register("shipping.first_name")} className={errors.shipping?.first_name ? "border-red-500" : ""} />
                            {errors.shipping?.first_name && <p className="text-xs text-red-500">{errors.shipping.first_name.message}</p>}
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">{t?.lastName || "Last name"} <span className="text-red-500">*</span></label>
                            <Input {...register("shipping.last_name")} className={errors.shipping?.last_name ? "border-red-500" : ""} />
                            {errors.shipping?.last_name && <p className="text-xs text-red-500">{errors.shipping.last_name.message}</p>}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.companyName || "Company name (optional)"}</label>
                        <Input {...register("shipping.company")} />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.country || "Country / Region"} <span className="text-red-500">*</span></label>
                        <Input {...register("shipping.country")} className={errors.shipping?.country ? "border-red-500" : ""} />
                        {errors.shipping?.country && <p className="text-xs text-red-500">{errors.shipping.country.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.streetAddress || "Street address"} <span className="text-red-500">*</span></label>
                        <Input {...register("shipping.address_1")} placeholder={t?.houseNumber || "House number and street name"} className={`mb-2 ${errors.shipping?.address_1 ? "border-red-500" : ""}`} />
                        {errors.shipping?.address_1 && <p className="text-xs text-red-500 mb-2">{errors.shipping.address_1.message}</p>}
                        <Input {...register("shipping.address_2")} placeholder={t?.apartment || "Apartment, suite, unit, etc. (optional)"} />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.city || "Town / City"} <span className="text-red-500">*</span></label>
                        <Input {...register("shipping.city")} className={errors.shipping?.city ? "border-red-500" : ""} />
                        {errors.shipping?.city && <p className="text-xs text-red-500">{errors.shipping.city.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.state || "State / County"} <span className="text-red-500">*</span></label>
                        <Input {...register("shipping.state")} className={errors.shipping?.state ? "border-red-500" : ""} />
                        {errors.shipping?.state && <p className="text-xs text-red-500">{errors.shipping.state.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.postcode || "Postcode / ZIP"} <span className="text-red-500">*</span></label>
                        <Input {...register("shipping.postcode")} className={errors.shipping?.postcode ? "border-red-500" : ""} />
                        {errors.shipping?.postcode && <p className="text-xs text-red-500">{errors.shipping.postcode.message}</p>}
                    </div>
                </div>
            </div>

            <div className="pt-6">
                <Button
                    type="submit"
                    className="bg-[#263586] hover:bg-[#1e2a6a] text-white px-8 h-12 text-base font-medium rounded-md w-full md:w-auto"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (t?.saving || "Saving...") : (t?.saveChanges || "Save changes")}
                </Button>
            </div>
        </form>
    );
}
