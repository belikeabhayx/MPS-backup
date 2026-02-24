import ContactForm from "./contactForm";
import { Phone, MapPin, Clock } from "lucide-react";

export default function ContactUsPage() {
    return (
        <div className="h-auto md:h-[600px] lg:h-[640px] bg-[#F7F8FB] pt-8 pb-12 md:pb-12 lg:pb-16 mb-12 md:mb-32 lg:mb-56">
            <div className="max-w-7xl mx-auto px-4 md:px-8">

                {/* Breadcrumb */}
                <div className="text-sm text-muted-foreground mb-4 hidden md:block">
                    <span>Home</span> <span className="mx-1">/</span> <span className="text-foreground">Contact us</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 lg:gap-24">

                    {/* Left Column: Contact Info */}
                    <div className="flex flex-col space-y-6 lg:space-y-8 font-medium">
                        <div>
                            <h1 className="text-4xl md:text-4xl lg:text-5xl font-serif text-[#263586] mt-16 md:mt-0 mb-12 md:mb-4 lg:mb-8 font-medium text-center md:text-left">Contact us</h1>

                            <div className="space-y-4 lg:space-y-6">
                                {/* Reach out to us */}
                                <div className="flex gap-4 items-start">
                                    <Phone className="w-5 h-5 lg:w-6 lg:h-6 text-[#263586] mt-1 shrink-0" fill="currentColor" />
                                    <div>
                                        <h2 className="text-xl lg:text-2xl font-serif text-[#263586] mb-1">Reach out to us</h2>
                                        <div className="text-sm lg:text-base font-medium font-satoshi text-black">
                                            <p>info@marinepartsystem.com</p>
                                            <p>+31 6 82439981</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Main Address */}
                                <div className="flex gap-4 items-start">
                                    <MapPin className="w-5 h-5 lg:w-6 lg:h-6 text-[#263586] mt-1 shrink-0" fill="currentColor" />
                                    <div>
                                        <h2 className="text-xl lg:text-2xl font-serif text-[#263586] mb-1">Main Address</h2>
                                        <p className="text-sm lg:text-base font-medium font-satoshi text-black">
                                            Seeaster 10, 9051 VG Stiens, Friesland, Netherlands.
                                        </p>
                                    </div>
                                </div>

                                {/* Return Goods Address */}
                                <div className="flex gap-4 items-start">
                                    <MapPin className="w-5 h-5 lg:w-6 lg:h-6 text-[#263586] mt-1 shrink-0" fill="currentColor" />
                                    <div>
                                        <h2 className="text-xl lg:text-2xl font-serif text-[#263586] mb-1">Return Goods Address</h2>
                                        <p className="text-sm lg:text-base font-medium font-satoshi text-black">
                                            Ljipstrjitte 10, 9051 AS Stiens, Friesland, Netherlands.
                                        </p>
                                    </div>
                                </div>

                                {/* Opening Hours (Labeled Main Address in design) */}
                                <div className="flex gap-4 items-start">
                                    <Clock className="w-5 h-5 lg:w-6 lg:h-6 text-[#263586] mt-1 shrink-0" />
                                    <div>
                                        <h2 className="text-xl lg:text-2xl font-serif text-[#263586] mb-1">Main Address</h2>
                                        <div className="text-sm lg:text-base font-medium font-satoshi text-black">
                                            <p><span className="w-24 inline-block">Mon - Fri :</span> 08:00 - 17:30</p>
                                            <p><span className="w-24 inline-block">Saturday:</span> 09:00 - 15.30</p>
                                            <p><span className="w-24 inline-block">Sunday:</span> Closed</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="text-black text-sm lg:text-base font-satoshi mt-2 lg:mt-4 pl-9 lg:pl-10">
                            <p className="font-medium">Please Note:</p>
                            <p>For visits we are only open by appointment.</p>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <ContactForm />

                </div>
            </div>
        </div>
    );
}
