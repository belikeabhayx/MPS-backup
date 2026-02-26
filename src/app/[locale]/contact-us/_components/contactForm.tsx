"use client";

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { submitContactForm } from '../actions'

const contactSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(5, "Phone number is too short"),
    message: z.string().min(10, "Message must be at least 10 characters long"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const ContactForm = ({ dict }: { dict?: any }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            message: "",
        },
    });

    const onSubmit = async (data: ContactFormValues) => {
        setIsSubmitting(true);
        setSuccessMessage("");
        setErrorMessage("");

        try {
            const result = await submitContactForm(data);
            if (result.success) {
                setSuccessMessage(result.message);
                reset();
            } else {
                setErrorMessage(result.message);
            }
        } catch (error) {
            setErrorMessage("An unexpected error occurred. Please try again later.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl p-5 md:p-6 lg:p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] mt-8 md:mt-44 lg:mt-28 font-satoshi w-full md:max-w-[340px] lg:max-w-[471px] h-auto md:min-h-[500px] lg:min-h-[660px] mx-auto lg:mx-0">
            {successMessage ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4 py-12">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h3 className="text-2xl font-serif text-[#263586]">{dict?.contactUs?.form?.thankYou || "Thank You!"}</h3>
                    <p className="text-gray-600 font-medium">{successMessage}</p>
                    <Button
                        onClick={() => setSuccessMessage("")}
                        className="mt-6 bg-[#2A2E88] hover:bg-[#2A2E88]/90 text-white"
                    >
                        {dict?.contactUs?.form?.anotherMessage || "Send another message"}
                    </Button>
                </div>
            ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col h-full gap-5">
                    {errorMessage && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">
                            {errorMessage}
                        </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="">
                            <label htmlFor="firstName" className="text-sm font-medium text-[#000000] font-satoshi">
                                {dict?.contactUs?.form?.firstName || "First name"}
                            </label>
                            <Input
                                id="firstName"
                                placeholder={dict?.contactUs?.form?.firstName || "First name"}
                                {...register("firstName")}
                                className={cn(
                                    "bg-[#F7F8FB] border-transparent focus-visible:bg-white focus-visible:border-primary/20 h-10 mt-2",
                                    errors.firstName && "border-red-500 focus-visible:border-red-500"
                                )}
                            />
                            {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
                        </div>
                        <div className="">
                            <label htmlFor="lastName" className="text-sm font-medium text-[#000000] font-satoshi">
                                {dict?.contactUs?.form?.lastName || "Last name"}
                            </label>
                            <Input
                                id="lastName"
                                placeholder={dict?.contactUs?.form?.lastName || "Last name"}
                                {...register("lastName")}
                                className={cn(
                                    "bg-[#F7F8FB] border-transparent focus-visible:bg-white focus-visible:border-primary/20 h-10 mt-2",
                                    errors.lastName && "border-red-500 focus-visible:border-red-500"
                                )}
                            />
                            {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
                        </div>
                    </div>

                    <div className="">
                        <label htmlFor="email" className="text-sm font-medium text-[#000000] font-satoshi">
                            {dict?.contactUs?.form?.email || "E-mail"}
                        </label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="you@company.com"
                            {...register("email")}
                            className={cn(
                                "bg-[#F7F8FB] border-transparent focus-visible:bg-white focus-visible:border-primary/20 h-10 mt-2",
                                errors.email && "border-red-500 focus-visible:border-red-500"
                            )}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>

                    <div className="">
                        <label htmlFor="phone" className="text-sm font-medium text-[#000000] font-satoshi">
                            {dict?.contactUs?.form?.phone || "Phone number"}
                        </label>
                        <Input
                            id="phone"
                            type="tel"
                            placeholder="+1 (555) 000-0000"
                            {...register("phone")}
                            className={cn(
                                "bg-[#F7F8FB] border-transparent focus-visible:bg-white focus-visible:border-primary/20 h-10 mt-2",
                                errors.phone && "border-red-500 focus-visible:border-red-500"
                            )}
                        />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>

                    <div className="flex flex-col flex-1">
                        <label htmlFor="message" className="text-sm font-medium text-[#000000] font-satoshi">
                            {dict?.contactUs?.form?.messageLabel || "Your message"}
                        </label>
                        <textarea
                            id="message"
                            {...register("message")}
                            className={cn(
                                "flex w-full rounded-md bg-[#F7F8FB] px-3 py-2 text-sm mt-2",
                                "placeholder:text-muted-foreground focus-visible:outline-none",
                                "focus-visible:ring-[3px] focus-visible:ring-primary/20 focus-visible:bg-white",
                                "disabled:cursor-not-allowed disabled:opacity-50 resize-none h-full",
                                errors.message && "border border-red-500 ring-red-500 focus-visible:ring-red-500"
                            )}
                            placeholder={dict?.contactUs?.form?.messagePlaceholder || "Leave us a message..."}
                        />
                        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                    </div>

                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-12 bg-[#2A2E88] hover:bg-[#2A2E88]/90 text-white rounded-md text-base mt-2 flex items-center justify-center"
                    >
                        {isSubmitting ? (
                            <div className="w-5 h-5 border-2 border-white border-t-transparent shrink-0 rounded-full animate-spin"></div>
                        ) : (
                            dict?.contactUs?.form?.submit || "Submit"
                        )}
                    </Button>
                </form>
            )}
        </div>
    )
}

export default ContactForm