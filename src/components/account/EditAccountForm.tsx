"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Customer } from "@/lib/api/types";
import { updateProfile } from "@/app/(auth)/my-account/edit-account/actions";

interface EditAccountFormProps {
    customer: Customer | null;
}

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button
            type="submit"
            className="bg-[#263586] hover:bg-[#1e2a6a] text-white px-8 h-12 text-base font-medium rounded-md"
            disabled={pending}
        >
            {pending ? "Saving..." : "Save changes"}
        </Button>
    );
}

export default function EditAccountForm({ customer }: EditAccountFormProps) {
    const [state, setState] = useState<{ success: boolean; message: string } | null>(null);

    async function clientAction(formData: FormData) {
        const result = await updateProfile(null, formData);
        setState(result);
    }

    return (
        <form action={clientAction} className="space-y-8 max-w-3xl">
            {state && (
                <div className={`p-4 rounded-md ${state.success ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                    {state.message}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor="firstName" className="text-base font-normal text-gray-700 block">First name <span className="text-red-500">*</span></label>
                    <Input
                        id="firstName"
                        name="firstName"
                        defaultValue={customer?.first_name}
                        required
                        className="h-12 border-gray-300"
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="lastName" className="text-base font-normal text-gray-700 block">Last name <span className="text-red-500">*</span></label>
                    <Input
                        id="lastName"
                        name="lastName"
                        defaultValue={customer?.last_name}
                        required
                        className="h-12 border-gray-300"
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label htmlFor="displayName" className="text-base font-normal text-gray-700 block">Display name <span className="text-red-500">*</span></label>
                <Input
                    id="displayName"
                    name="displayName"
                    defaultValue={customer?.username} // 'username' in Customer type typically maps to display name in WC context or user_login
                    required
                    className="h-12 border-gray-300"
                />
                <p className="text-sm text-gray-500 italic">This will be how your name will be displayed in the account section and in reviews</p>
            </div>

            <div className="space-y-2">
                <label htmlFor="email" className="text-base font-normal text-gray-700 block">Email address <span className="text-red-500">*</span></label>
                <Input
                    id="email"
                    name="email"
                    type="email"
                    defaultValue={customer?.email}
                    required
                    className="h-12 border-gray-300"
                />
            </div>

            <div className="pt-6">
                <h3 className="text-xl font-medium text-gray-900 mb-6">Password change</h3>

                <div className="space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="currentPassword" className="text-base font-normal text-gray-700 block">Current password (leave blank to leave unchanged)</label>
                        <Input
                            id="currentPassword"
                            name="currentPassword"
                            type="password"
                            className="h-12 border-gray-300"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="newPassword" className="text-base font-normal text-gray-700 block">New password (leave blank to leave unchanged)</label>
                        <Input
                            id="newPassword"
                            name="newPassword"
                            type="password"
                            className="h-12 border-gray-300"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="confirmPassword" className="text-base font-normal text-gray-700 block">Confirm new password</label>
                        <Input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            className="h-12 border-gray-300"
                        />
                    </div>
                </div>
            </div>

            <div className="pt-4">
                <SubmitButton />
            </div>
        </form>
    );
}
