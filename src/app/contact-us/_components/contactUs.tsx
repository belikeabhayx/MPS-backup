
import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function ContactUsPage() {
    return (
        <div className="h-[640px] bg-[#F7F8FB] pt-8 pb-16 mb-72">
            <div className="max-w-7xl mx-auto px-4 md:px-8">

                {/* Breadcrumb */}
                <div className="text-sm text-muted-foreground mb-4">
                    <span>Home</span> <span className="mx-1">/</span> <span className="text-foreground">Contact us</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

                    {/* Left Column: Contact Info */}
                    <div className="flex flex-col space-y-8">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-serif text-[#2A2E88] mb-4">Contact us</h1>

                            <div className="text-base leading-relaxed text-gray-800 font-medium font-satoshi">
                                <p className="text-[#000000]">info@marinepartsystem.com</p>
                                <p className="text-[#000000]">+31 6 82439981</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <h2 className="text-2xl font-serif font-bold text-[#000000]">Main Address:</h2>
                                <p className="text-[#000000] font-medium font-satoshi">Seeaster 10, 9051 VG Stiens, Friesland, Netherlands.</p>
                            </div>

                            <div>
                                <h2 className="text-2xl font-serif font-bold text-[#000000]">Return Goods Address</h2>
                                <p className="text-[#000000] font-medium font-satoshi">Ljipstrjitte 10, 9051 AS Stiens, Friesland, Netherlands.</p>
                            </div>
                        </div>

                        <div className="text-[#000000] font-satoshi font-medium">
                            <p><span className="w-24 inline-block">Monday:</span> 08:00 - 17:30</p>
                            <p><span className="w-24 inline-block">Tuesday:</span> 08:00 - 17:30</p>
                            <p><span className="w-24 inline-block">Wednesday:</span> 08:00 - 17:30</p>
                            <p><span className="w-24 inline-block">Thursday:</span> 08:00 - 17:30</p>
                            <p><span className="w-24 inline-block">Friday:</span> 08:00 - 17:30</p>
                            <p><span className="w-24 inline-block">Saturday:</span> 09:00 - 15.30</p>
                            <p><span className="w-24 inline-block">Sunday:</span> Closed</p>
                        </div>

                        <div className="text-[#000000] text-xs font-satoshi">
                            <p>Please Note:</p>
                            <p>For visits we are only open by appointment.</p>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] mt-28 font-satoshi w-[471px] h-[660px]">
                        <form className="flex flex-col h-full gap-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="">
                                    <label htmlFor="firstName" className="text-sm font-medium text-[#000000]">
                                        First name
                                    </label>
                                    <Input
                                        id="firstName"
                                        placeholder=""
                                        className="bg-[#F7F8FB] border-transparent focus-visible:bg-white focus-visible:border-primary/20 h-10 mt-2"
                                    />
                                </div>
                                <div className="">
                                    <label htmlFor="lastName" className="text-sm font-medium text-[#000000]">
                                        Last name
                                    </label>
                                    <Input
                                        id="lastName"
                                        placeholder=""
                                        className="bg-[#F7F8FB] border-transparent focus-visible:bg-white focus-visible:border-primary/20 h-10 mt-2"
                                    />
                                </div>
                            </div>

                            <div className="">
                                <label htmlFor="email" className="text-sm font-medium text-[#000000]">
                                    E-mail
                                </label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder=""
                                    className="bg-[#F7F8FB] border-transparent focus-visible:bg-white focus-visible:border-primary/20 h-10 mt-2"
                                />
                            </div>

                            <div className="">
                                <label htmlFor="phone" className="text-sm font-medium text-[#000000]">
                                    Phone number
                                </label>
                                <Input
                                    id="phone"
                                    type="tel"
                                    placeholder=""
                                    className="bg-[#F7F8FB] border-transparent focus-visible:bg-white focus-visible:border-primary/20 h-10 mt-2"
                                />
                            </div>

                            <div className="flex flex-col flex-1">
                                <label htmlFor="message" className="text-sm font-medium text-[#000000]">
                                    Your message
                                </label>
                                <textarea
                                    id="message"
                                    className={cn(
                                        "flex w-full rounded-md bg-[#F7F8FB] px-3 py-2 text-sm mt-2",
                                        "placeholder:text-muted-foreground focus-visible:outline-none",
                                        "focus-visible:ring-[3px] focus-visible:ring-primary/20 focus-visible:bg-white",
                                        "disabled:cursor-not-allowed disabled:opacity-50 resize-none h-full"
                                    )}
                                    placeholder=""
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full h-12 bg-[#2A2E88] hover:bg-[#2A2E88]/90 text-white rounded-md text-base mt-2"
                            >
                                Submit
                            </Button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
}
