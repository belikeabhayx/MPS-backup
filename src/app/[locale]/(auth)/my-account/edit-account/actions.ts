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
        name: displayName,
        // trying additional fields that might map to display name depending on WP config
        nickname: displayName,
        slug: displayName.toLowerCase().replace(/\s+/g, '-'),
        email: email,
    };

    // Handle password change if requested
    if (newPassword) {
        if (newPassword !== confirmPassword) {
            return { success: false, message: "New passwords do not match." };
        }
        updateData.password = newPassword;
    }

    console.log("Sending update data to WC/WP API:", updateData);
    const result = await updateCustomer("me", updateData);
    console.log("Update result from API wrapper:", result);

    if (result.success) {
        revalidatePath("/my-account");
        revalidatePath("/my-account/edit-account");
        return { success: true, message: "Account details changed successfully." };
    } else {
        return { success: false, message: result.error || "Failed to update profile. Please try again." };
    }
}
