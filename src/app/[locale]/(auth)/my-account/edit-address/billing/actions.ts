"use server";

import { z } from "zod";
import { updateCustomer } from "@/lib/api/customers";
import { revalidatePath } from "next/cache";

const billingSchema = z.object({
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

export async function updateBillingAddress(prevState: any, data: z.infer<typeof billingSchema>) {
    const parsed = billingSchema.safeParse(data);

    if (!parsed.success) {
        return {
            success: false,
            message: "Invalid form data based on server validation.",
        };
    }

    const result = await updateCustomer("me", {
        billing: {
            ...parsed.data,
            company: parsed.data.company || "",
            address_2: parsed.data.address_2 || "",
            state: parsed.data.state || "",
        } as any,
    });

    if (result.success) {
        revalidatePath("/my-account");
        revalidatePath("/my-account/edit-address");
        return { success: true, message: "Billing address updated successfully." };
    } else {
        return { success: false, message: result.error || "Failed to update billing address." };
    }
}
