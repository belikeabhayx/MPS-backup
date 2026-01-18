import Image from 'next/image'

const CTA = () => {
    return (
        <div className="container mx-auto px-4 absolute -top-60 left-1/2 -translate-x-1/2 z-20 max-w-7xl h-[286px]">
            <div className="bg-[#F57C00] rounded-lg p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 shadow-xl w-full mx-auto overflow-hidden">
                {/* Image Section */}
                <div className="shrink-0 relative md:w-48 md:h-48">
                    {/* Circle Image Wrapper - Using a placeholder color since we don't have the image */}
                    <div className="w-full h-full rounded-full overflow-hidden relative">
                        <Image src="/footer/pic.png" alt="Support" fill className="object-cover" />

                    </div>
                    {/* Decorative small bubbles/avatars could go here if in design */}
                </div>

                {/* Text Section */}
                <div className="flex-1 text-center md:text-left space-y-4">
                    <h2 className="text-3xl md:text-4xl font-serif text-[#1E2548] leading-tight">
                        For any inquiries, feel free to contact us.
                    </h2>
                    <p className="text-[#1E2548]/80 text-sm md:text-base max-w-2xl font-satoshi">
                        Lorem ipsum dolor sit amet consectetur. Vel diam est purus suspendisse ipsum dolor est sit. Est eget commodo nec et netus consectetur in. Nunc sed feugiat vel massa.
                    </p>
                    <div className="flex flex-wrap gap-8 justify-center md:justify-start pt-2 font-satoshi">
                        <button className="bg-[#263586] text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-900 transition-colors">
                            Get in touch
                        </button>
                        <button className="bg-white text-[#1E2548] px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                            Reach out
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CTA