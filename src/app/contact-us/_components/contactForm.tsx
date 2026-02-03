import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import React from 'react'

const ContactForm = () => {
    return (
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] mt-8 md:mt-28 font-satoshi w-full md:max-w-[471px] h-auto md:min-h-[660px]">
            <form className="flex flex-col h-full gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="">
                        <label htmlFor="firstName" className="text-sm font-medium text-[#000000] font-satoshi">
                            First name
                        </label>
                        <Input
                            id="firstName"
                            placeholder="First name"
                            className="bg-[#F7F8FB] border-transparent focus-visible:bg-white focus-visible:border-primary/20 h-10 mt-2"
                        />
                    </div>
                    <div className="">
                        <label htmlFor="lastName" className="text-sm font-medium text-[#000000] font-satoshi">
                            Last name
                        </label>
                        <Input
                            id="lastName"
                            placeholder="Last name"
                            className="bg-[#F7F8FB] border-transparent focus-visible:bg-white focus-visible:border-primary/20 h-10 mt-2"
                        />
                    </div>
                </div>

                <div className="">
                    <label htmlFor="email" className="text-sm font-medium text-[#000000] font-satoshi">
                        E-mail
                    </label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        className="bg-[#F7F8FB] border-transparent focus-visible:bg-white focus-visible:border-primary/20 h-10 mt-2"
                    />
                </div>

                <div className="">
                    <label htmlFor="phone" className="text-sm font-medium text-[#000000] font-satoshi">
                        Phone number
                    </label>
                    <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        className="bg-[#F7F8FB] border-transparent focus-visible:bg-white focus-visible:border-primary/20 h-10 mt-2"
                    />
                </div>

                <div className="flex flex-col flex-1">
                    <label htmlFor="message" className="text-sm font-medium text-[#000000] font-satoshi">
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
                        placeholder="Leave us a message..."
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
    )
}

export default ContactForm