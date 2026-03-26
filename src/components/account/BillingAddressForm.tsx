"use client";

import { useState, useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Customer } from "@/lib/api/types";
import { WcCountry } from "@/lib/api/locations";
import { updateBillingAddress } from "../../app/[locale]/(auth)/my-account/edit-address/billing/actions";
import { useParams } from "next/navigation";

interface Dictionary {
    account?: {
        address?: {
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

const billingFormSchema = z.object({
    first_name: z.string().min(1, "First name is required"),
    last_name: z.string().min(1, "Last name is required"),
    company: z.string().optional(),
    country: z.string().min(1, "Country is required"),
    address_1: z.string().min(1, "Street address is required"),
    address_2: z.string().optional(),
    city: z.string().min(1, "City is required"),
    state: z.string().optional(),
    postcode: z.string().min(1, "Postcode / ZIP is required"),
    phone: z.string().min(1, "Phone is required"),
    email: z.string().email("Invalid email address"),
});

type BillingFormValues = z.infer<typeof billingFormSchema>;

interface BillingAddressFormProps {
    customer: Customer | null;
    countries: WcCountry[];
}

export default function BillingAddressForm({ customer, countries }: BillingAddressFormProps) {
    const [serverState, setServerState] = useState<{ success: boolean; message: string } | null>(null);
    const params = useParams();
    const lang = (params?.locale as string) || 'en';
    const [dict, setDict] = useState<Dictionary>({});

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    const t = dict?.account?.address;

    const form = useForm<BillingFormValues>({
        resolver: zodResolver(billingFormSchema),
        defaultValues: {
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
    });

    const { register, handleSubmit, formState: { errors, isSubmitting }, control } = form;

    const selectedCountryCode = useWatch({
        control,
        name: "country",
    });

    const selectedCountry = countries?.find(c => c.code === selectedCountryCode);
    const hasStates = selectedCountry && selectedCountry.states && selectedCountry.states.length > 0;

    async function onSubmit(data: BillingFormValues) {
        setServerState(null);
        const result = await updateBillingAddress(null, {
            ...data,
            state: data.state || "",
            company: data.company || "",
            address_2: data.address_2 || ""
        });
        setServerState(result);
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-2xl">
            {serverState && (
                <div className={`p-4 rounded-md ${serverState.success ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                    {serverState.message}
                </div>
            )}

            <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.firstName || "First name"} <span className="text-red-500">*</span></label>
                        <Input {...register("first_name")} className={errors.first_name ? "border-red-500" : ""} />
                        {errors.first_name && <p className="text-xs text-red-500">{errors.first_name.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.lastName || "Last name"} <span className="text-red-500">*</span></label>
                        <Input {...register("last_name")} className={errors.last_name ? "border-red-500" : ""} />
                        {errors.last_name && <p className="text-xs text-red-500">{errors.last_name.message}</p>}
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">{t?.companyName || "Company name (optional)"}</label>
                    <Input {...register("company")} />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">{t?.country || "Country / Region"} <span className="text-red-500">*</span></label>
                    <select
                        {...register("country")}
                        className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.country ? "border-red-500" : ""}`}
                    >
                        <option value="">{t?.country ? `Select ${t.country}` : "Select a country"}</option>
                        {countries?.map((c) => (
                            <option key={c.code} value={c.code}>{c.name}</option>
                        ))}
                    </select>
                    {errors.country && <p className="text-xs text-red-500">{errors.country.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">{t?.streetAddress || "Street address"} <span className="text-red-500">*</span></label>
                    <Input {...register("address_1")} placeholder={t?.houseNumber || "House number and street name"} className={`mb-2 ${errors.address_1 ? "border-red-500" : ""}`} />
                    {errors.address_1 && <p className="text-xs text-red-500 mb-2">{errors.address_1.message}</p>}
                    <Input {...register("address_2")} placeholder={t?.apartment || "Apartment, suite, unit, etc. (optional)"} />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">{t?.city || "Town / City"} <span className="text-red-500">*</span></label>
                    <Input {...register("city")} className={errors.city ? "border-red-500" : ""} />
                    {errors.city && <p className="text-xs text-red-500">{errors.city.message}</p>}
                </div>

                {hasStates ? (
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">{t?.state || "State / County"} <span className="text-red-500">*</span></label>
                        <select
                            {...register("state", { required: hasStates })}
                            className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.state ? "border-red-500" : ""}`}
                        >
                            <option value="">{t?.state ? `Select ${t.state}` : "Select a state"}</option>
                            {selectedCountry.states.map((s: any) => (
                                <option key={s.code} value={s.code}>{s.name}</option>
                            ))}
                        </select>
                        {errors.state && <p className="text-xs text-red-500">{errors.state.message}</p>}
                    </div>
                ) : null}

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">{t?.postcode || "Postcode / ZIP"} <span className="text-red-500">*</span></label>
                    <Input {...register("postcode")} className={errors.postcode ? "border-red-500" : ""} />
                    {errors.postcode && <p className="text-xs text-red-500">{errors.postcode.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">{t?.phone || "Phone"} <span className="text-red-500">*</span></label>
                    <Input {...register("phone")} className={errors.phone ? "border-red-500" : ""} />
                    {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">{t?.email || "Email address"} <span className="text-red-500">*</span></label>
                    <Input type="email" {...register("email")} className={errors.email ? "border-red-500" : ""} />
                    {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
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
