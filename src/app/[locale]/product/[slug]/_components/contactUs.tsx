import Image from 'next/image'

interface ContactUsProps {
    productName: string;
}

const ContactUs = ({ productName }: ContactUsProps) => {
    return (
        <div className="container mx-auto px-4 max-w-7xl mb-8 md:mb-16">
            <div className="bg-[#F7F8FB] rounded-2xl md:rounded-[2rem] p-6 sm:p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 w-full mx-auto md:min-h-[286px]">
                {/* Left: Image & Text Group */}
                <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-10 text-center sm:text-left w-full lg:w-auto">
                    {/* Image Section */}
                    <div className="shrink-0 relative w-32 h-32 min-h-[128px] min-w-[128px] md:w-[233px] md:h-[233px] md:min-h-[233px] md:min-w-[233px]">
                        <div className="w-full h-full rounded-full overflow-hidden relative">
                            <Image src="/footer/pic.avif" alt="Support" fill className="object-cover" />
                        </div>
                    </div>

                    {/* Text Section */}
                    <div className="space-y-2 max-w-sm sm:max-w-md md:max-w-lg mx-auto sm:mx-0">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#1E2548] leading-[1.4] md:leading-[1.2]">
                            Have a question about <br className="hidden sm:block" />
                            <span className="inline-block">{productName}?</span> <br className="hidden sm:block" />
                            Please contact us
                        </h2>
                    </div>
                </div>

                {/* Right: Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4 items-center justify-center font-satoshi shrink-0 w-full lg:w-auto">
                    <a className="w-full sm:w-auto bg-[#263586] text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-900 transition-colors whitespace-nowrap text-center"
                        href="tel:+31682439981">
                        Get in touch
                    </a>
                    <a className="w-full sm:w-auto bg-transparent border border-[#263586] text-[#263586] px-8 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors whitespace-nowrap text-center"
                        href="mailto:info@marinepartsystem.com">
                        Reach out
                    </a>
                </div>
            </div>
        </div>
    )
}

export default ContactUs
