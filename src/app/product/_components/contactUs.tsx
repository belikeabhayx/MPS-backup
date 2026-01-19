import Image from 'next/image'

const ContactUs = () => {
    return (
        <div className="container mx-auto px-4 max-w-7xl h-[286px]">
            <div className="bg-[#F7F8FB] rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 w-full mx-auto">
                {/* Left: Image & Text Group */}
                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10 text-center md:text-left">
                    {/* Image Section */}
                    <div className="shrink-0 relative w-32 h-32 md:w-40 md:h-40">
                        <div className="w-full h-full rounded-full overflow-hidden relative">
                            <Image src="/footer/pic.png" alt="Support" fill className="object-cover" />
                        </div>
                    </div>

                    {/* Text Section */}
                    <div className="space-y-1">
                        <h2 className="text-2xl md:text-4xl font-serif text-[#1E2548] leading-[1.2]">
                            Have a question about <br className="hidden md:block" />
                            {`{product name}`}? <br className="hidden md:block" />
                            Please contact us
                        </h2>
                    </div>
                </div>

                {/* Right: Buttons */}
                <div className="flex flex-wrap gap-4 items-center justify-center font-satoshi shrink-0">
                    <button className="bg-[#263586] text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-900 transition-colors whitespace-nowrap">
                        Get in touch
                    </button>
                    <button className="bg-transparent border border-[#263586] text-[#263586] px-8 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors whitespace-nowrap">
                        Reach out
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ContactUs