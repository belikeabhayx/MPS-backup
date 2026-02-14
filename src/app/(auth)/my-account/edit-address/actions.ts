"use server";

import { z } from "zod";
import { updateCustomer } from "@/lib/api/customers";
import { revalidatePath } from "next/cache";

const addressSchema = z.object({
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

export async function updateAddress(prevState: any, data: z.infer<typeof addressSchema>) {
    const parsed = addressSchema.safeParse(data);

    if (!parsed.success) {
        return {
            success: false,
            message: "Invalid form data based on server validation.",
        };
    }

    const result = await updateCustomer("me", {
        billing: parsed.data.billing,
        shipping: parsed.data.shipping,
    });

    if (result.success) {
        revalidatePath("/my-account");
        revalidatePath("/my-account/edit-address");
        return { success: true, message: "Address updated successfully." };
    } else {
        return { success: false, message: result.error || "Failed to update address." };
    }
}
