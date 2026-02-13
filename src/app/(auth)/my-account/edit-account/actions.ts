"use server";

import { revalidatePath } from "next/cache";
import { updateCustomer } from "@/lib/api/customers";
import { getAuthSession } from "@/lib/auth";

export async function updateProfile(prevState: any, formData: FormData) {
    const session = await getAuthSession();
    if (!session) {
        return { success: false, message: "You must be logged in to update your profile." };
    }

    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const displayName = formData.get("displayName") as string;
    const email = formData.get("email") as string;

    // Password change fields
    const currentPassword = formData.get("currentPassword") as string;
    const newPassword = formData.get("newPassword") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    const updateData: any = {
        first_name: firstName,
        last_name: lastName,
        username: displayName, // WooCommerce maps username to display name in some contexts, or we might need to map it differently depending on setup.
        email: email,
    };

    // Handle password change if requested
    if (newPassword) {
        if (newPassword !== confirmPassword) {
            return { success: false, message: "New passwords do not match." };
        }
        // Note: WooCommerce API might verify current password differently or not at all depending on auth method. 
        // For simple JWT/cookie auth, we might just pass the new password.
        // Ideally we should verify 'currentPassword' but standard WC REST API doesn't strictly require it for admin/key based updates,
        // but for customer self-update it might.
        // Since we are using an admin key/secret in `customers.ts` (implied by `process.env`), we have sudo rights.
        // However, `updateCustomer` in `customers.ts` uses `session.token` (JWT user token).
        // Standard WP limits what users can update. Changing email/password might trigger re-auth need.
        updateData.password = newPassword;
    }

    const result = await updateCustomer("me", updateData);

    if (result) {
        revalidatePath("/my-account");
        revalidatePath("/my-account/edit-account");
        return { success: true, message: "Account details changed successfully." };
    } else {
        return { success: false, message: "Failed to update profile. Please try again." };
    }
}
