"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Customer } from "@/lib/api/types";
import { updateProfile } from "@/app/[locale]/(auth)/my-account/edit-account/actions";
import { useParams } from "next/navigation";

interface Dictionary {
    account?: {
        profile?: {
            firstName?: string;
            lastName?: string;
            username?: string;
            usernameNote?: string;
            displayName?: string;
            displayNameNote?: string;
            email?: string;
            passwordChange?: string;
            currentPassword?: string;
            newPassword?: string;
            confirmPassword?: string;
            saveChanges?: string;
            saving?: string;
        };
    };
}

// Define the validation schema
const accountFormSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    displayName: z.string().min(1, "Display name is required"),
    email: z.string().email("Invalid email address"),
    currentPassword: z.string().optional(),
    newPassword: z.string().optional(),
    confirmPassword: z.string().optional(),
}).refine((data) => {
    // If a new password is provided, confirm password must match
    if (data.newPassword && data.newPassword !== data.confirmPassword) {
        return false;
    }
    return true;
}, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
}).refine((data) => {
    // If a new password is explicitly set (even if empty, but here it's undefined if empty usually, let's treat empty string as no change)
    if (data.newPassword && data.newPassword.length > 0 && (!data.confirmPassword || data.confirmPassword.length === 0)) {
        return false;
    }
    return true;
}, {
    message: "Please confirm your new password",
    path: ["confirmPassword"],
});

type AccountFormValues = z.infer<typeof accountFormSchema>;

interface EditAccountFormProps {
    customer: Customer | null;
}

export default function EditAccountForm({ customer }: EditAccountFormProps) {
    const [serverState, setServerState] = useState<{ success: boolean; message: string } | null>(null);
    const params = useParams();
    const lang = (params?.locale as string) || 'en';
    const [dict, setDict] = useState<Dictionary>({});

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    const t = dict?.account?.profile;

    const form = useForm<AccountFormValues>({
        resolver: zodResolver(accountFormSchema),
        defaultValues: {
            firstName: customer?.first_name || "",
            lastName: customer?.last_name || "",
            displayName: customer?.display_name || customer?.username || "",
            email: customer?.email || "",
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        },
    });

    const { register, handleSubmit, formState: { errors, isSubmitting } } = form;

    async function onSubmit(data: AccountFormValues) {
        setServerState(null);

        const formData = new FormData();
        formData.append("firstName", data.firstName);
        formData.append("lastName", data.lastName);
        formData.append("displayName", data.displayName);
        formData.append("email", data.email);

        if (data.currentPassword) formData.append("currentPassword", data.currentPassword);
        if (data.newPassword) formData.append("newPassword", data.newPassword);
        if (data.confirmPassword) formData.append("confirmPassword", data.confirmPassword);

        const result = await updateProfile(null, formData);
        setServerState(result);

        // Reset password fields on successful update
        if (result?.success) {
            form.setValue("currentPassword", "");
            form.setValue("newPassword", "");
            form.setValue("confirmPassword", "");
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-3xl">
            {serverState && (
                <div className={`p-4 rounded-md ${serverState.success ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                    {serverState.message}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor="firstName" className="text-base font-normal text-gray-700 block">{t?.firstName || "First name"} <span className="text-red-500">*</span></label>
                    <Input
                        id="firstName"
                        {...register("firstName")}
                        className={`h-12 border-gray-300 ${errors.firstName ? "border-red-500" : ""}`}
                    />
                    {errors.firstName && <p className="text-sm text-red-500 mt-1">{errors.firstName.message}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor="lastName" className="text-base font-normal text-gray-700 block">{t?.lastName || "Last name"} <span className="text-red-500">*</span></label>
                    <Input
                        id="lastName"
                        {...register("lastName")}
                        className={`h-12 border-gray-300 ${errors.lastName ? "border-red-500" : ""}`}
                    />
                    {errors.lastName && <p className="text-sm text-red-500 mt-1">{errors.lastName.message}</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor="username" className="text-base font-normal text-gray-700 block">{t?.username || "Username"} <span className="text-red-500">*</span></label>
                    <Input
                        id="username"
                        value={customer?.username || ""}
                        readOnly
                        disabled
                        className="h-12 border-gray-300 bg-gray-100 text-gray-500 cursor-not-allowed"
                    />
                    <p className="text-sm text-gray-500 italic">{t?.usernameNote || "Usernames cannot be changed."}</p>
                </div>

                <div className="space-y-2">
                    <label htmlFor="displayName" className="text-base font-normal text-gray-700 block">{t?.displayName || "Display name"} <span className="text-red-500">*</span></label>
                    <Input
                        id="displayName"
                        {...register("displayName")}
                        className={`h-12 border-gray-300 ${errors.displayName ? "border-red-500" : ""}`}
                    />
                    {errors.displayName && <p className="text-sm text-red-500 mt-1">{errors.displayName.message}</p>}
                    <p className="text-sm text-gray-500 italic">{t?.displayNameNote || "This will be how your name will be displayed in the account section and in reviews"}</p>
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="email" className="text-base font-normal text-gray-700 block">{t?.email || "Email address"} <span className="text-red-500">*</span></label>
                <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    className={`h-12 border-gray-300 ${errors.email ? "border-red-500" : ""}`}
                />
                {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
            </div>

            <div className="pt-6">
                <h3 className="text-xl font-medium text-gray-900 mb-6">{t?.passwordChange || "Password change"}</h3>

                <div className="space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="currentPassword" className="text-base font-normal text-gray-700 block">{t?.currentPassword || "Current password (leave blank to leave unchanged)"}</label>
                        <Input
                            id="currentPassword"
                            type="password"
                            {...register("currentPassword")}
                            className={`h-12 border-gray-300 ${errors.currentPassword ? "border-red-500" : ""}`}
                        />
                        {errors.currentPassword && <p className="text-sm text-red-500 mt-1">{errors.currentPassword.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="newPassword" className="text-base font-normal text-gray-700 block">{t?.newPassword || "New password (leave blank to leave unchanged)"}</label>
                        <Input
                            id="newPassword"
                            type="password"
                            {...register("newPassword")}
                            className={`h-12 border-gray-300 ${errors.newPassword ? "border-red-500" : ""}`}
                        />
                        {errors.newPassword && <p className="text-sm text-red-500 mt-1">{errors.newPassword.message}</p>}
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="confirmPassword" className="text-base font-normal text-gray-700 block">{t?.confirmPassword || "Confirm new password"}</label>
                        <Input
                            id="confirmPassword"
                            type="password"
                            {...register("confirmPassword")}
                            className={`h-12 border-gray-300 ${errors.confirmPassword ? "border-red-500" : ""}`}
                        />
                        {errors.confirmPassword && <p className="text-sm text-red-500 mt-1">{errors.confirmPassword.message}</p>}
                    </div>
                </div>
            </div>

            <div className="pt-4">
                <Button
                    type="submit"
                    className="bg-[#263586] hover:bg-[#1e2a6a] text-white px-8 h-12 text-base font-medium rounded-md"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (t?.saving || "Saving...") : (t?.saveChanges || "Save changes")}
                </Button>
            </div>
        </form>
    );
}
