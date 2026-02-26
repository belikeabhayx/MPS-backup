"use server";

import { z } from "zod";

const contactSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(5, "Phone number is too short"),
    message: z.string().min(10, "Message must be at least 10 characters long"),
});

export async function submitContactForm(data: z.infer<typeof contactSchema>) {
    try {
        // Validate the incoming data
        const parsedData = contactSchema.parse(data);

        // TODO: Replace with the actual WordPress or external API endpoint
        // Example:
        // const res = await fetch("https://mps.digital-monkey.in/wp-json/contact-form-7/v1/contact-forms/YOUR_FORM_ID/feedback", {
        //   method: "POST",
        //   headers: { "Content-Type": "application/json" },
        //   body: JSON.stringify(parsedData)
        // });

        // Simulating API network request
        await new Promise((resolve) => setTimeout(resolve, 1500));

        console.log("Contact form submitted successfully:", parsedData);

        return { success: true, message: "Thank you for reaching out! We will get back to you soon." };
    } catch (error) {
        if (error instanceof z.ZodError) {
            return { success: false, message: "Validation failed" };
        }
        return { success: false, message: "Failed to submit form. Please try again later." };
    }
}
