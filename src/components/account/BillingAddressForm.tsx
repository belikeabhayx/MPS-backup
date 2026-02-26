"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Customer } from "@/lib/api/types";
import { updateBillingAddress } from "../../app/[locale]/(auth)/my-account/edit-address/billing/actions";

const billingFormSchema = z.object({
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
});

type BillingFormValues = z.infer<typeof billingFormSchema>;

interface BillingAddressFormProps {
    customer: Customer | null;
}

export default function BillingAddressForm({ customer }: BillingAddressFormProps) {
    const [serverState, setServerState] = useState<{ success: boolean; message: string } | null>(null);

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

    const { register, handleSubmit, formState: { errors, isSubmitting } } = form;

    async function onSubmit(data: BillingFormValues) {
        setServerState(null);
        const result = await updateBillingAddress(null, data);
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
                        <label className="text-sm font-medium text-gray-700">First name <span className="text-red-500">*</span></label>
                        <Input {...register("first_name")} className={errors.first_name ? "border-red-500" : ""} />
                        {errors.first_name && <p className="text-xs text-red-500">{errors.first_name.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Last name <span className="text-red-500">*</span></label>
                        <Input {...register("last_name")} className={errors.last_name ? "border-red-500" : ""} />
                        {errors.last_name && <p className="text-xs text-red-500">{errors.last_name.message}</p>}
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Company name (optional)</label>
                    <Input {...register("company")} />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Country / Region <span className="text-red-500">*</span></label>
                    <Input {...register("country")} className={errors.country ? "border-red-500" : ""} />
                    {errors.country && <p className="text-xs text-red-500">{errors.country.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Street address <span className="text-red-500">*</span></label>
                    <Input {...register("address_1")} placeholder="House number and street name" className={`mb-2 ${errors.address_1 ? "border-red-500" : ""}`} />
                    {errors.address_1 && <p className="text-xs text-red-500 mb-2">{errors.address_1.message}</p>}
                    <Input {...register("address_2")} placeholder="Apartment, suite, unit, etc. (optional)" />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Town / City <span className="text-red-500">*</span></label>
                    <Input {...register("city")} className={errors.city ? "border-red-500" : ""} />
                    {errors.city && <p className="text-xs text-red-500">{errors.city.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">State / County <span className="text-red-500">*</span></label>
                    <Input {...register("state")} className={errors.state ? "border-red-500" : ""} />
                    {errors.state && <p className="text-xs text-red-500">{errors.state.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Postcode / ZIP <span className="text-red-500">*</span></label>
                    <Input {...register("postcode")} className={errors.postcode ? "border-red-500" : ""} />
                    {errors.postcode && <p className="text-xs text-red-500">{errors.postcode.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Phone <span className="text-red-500">*</span></label>
                    <Input {...register("phone")} className={errors.phone ? "border-red-500" : ""} />
                    {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email address <span className="text-red-500">*</span></label>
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
                    {isSubmitting ? "Saving changes..." : "Save changes"}
                </Button>
            </div>
        </form>
    );
}
