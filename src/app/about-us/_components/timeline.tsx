import Image from "next/image";

const Timeline = () => {
    const sections = [
        {
            title: "How we work",
            description:
                "We believe in making the process as easy and stress-free as possible for our customers. Our webshop is designed to provide a seamless browsing and shopping experience, with detailed product descriptions and clear pricing. If you're unsure about a part or need assistance, our friendly and knowledgeable team is just a call or email away. We're here to guide you through every step, from selecting the right part to ensuring it's installed and functioning correctly.",
            image: "/car.jpg",
            alt: "Forklift in warehouse",
        },
        {
            title: "What we do",
            description:
                "We believe in making the process as easy and stress-free as possible for our customers. Our webshop is designed to provide a seamless browsing and shopping experience, with detailed product descriptions and clear pricing. If you're unsure about a part or need assistance, our friendly and knowledgeable team is just a call or email away. We're here to guide you through every step, from selecting the right part to ensuring it's installed and functioning correctly.",
            image: "/car.jpg",
            alt: "Forklift moving cargo",
        },
        {
            title: "Our vision",
            description:
                "We believe in making the process as easy and stress-free as possible for our customers. Our webshop is designed to provide a seamless browsing and shopping experience, with detailed product descriptions and clear pricing. If you're unsure about a part or need assistance, our friendly and knowledgeable team is just a call or email away. We're here to guide you through every step, from selecting the right part to ensuring it's installed and functioning correctly.",
            image: "/car.jpg",
            alt: "Forklift in warehouse side view",
        },
    ];

    return (
        <section className="bg-white overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 pt-16 lg:pt-24 pb-12 md:pb-20">
                {/* Intro */}
                <div className="text-center">
                    <p className="mx-auto font-medium leading-relaxed text-black text-[16px] sm:text-[18px] md:text-[20px] lg:text-[24px] xl:text-[30px] font-satoshi">
                        MarinePartSystem (MPS) began with a practical need and a clear mission:
                        <br className="hidden sm:block" />
                        to make it more affordable to repair and maintain marine diesel engines
                    </p>
                </div>
            </div>

            {/* Sections */}
            <div className="flex flex-col">
                {sections.map((section, index) => (
                    <div key={index} className="relative w-full overflow-hidden mb-16 md:mb-24 lg:mb-44">
                        {/* Desktop Image - Absolute positioned to side */}
                        <div
                            className={`hidden lg:block absolute top-0 lg:w-[48vw] xl:w-[618px] h-full ${index % 2 === 0 ? "right-0" : "left-0"
                                }`}
                        >
                            <div className="relative w-full h-full">
                                <Image
                                    src={section.image}
                                    alt={section.alt}
                                    fill
                                    className="object-cover"
                                    sizes="(min-width: 1280px) 618px, 50vw"
                                />
                            </div>
                        </div>

                        {/* Content Container */}
                        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 relative z-10 w-full">
                            <div
                                className={`flex flex-col lg:items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
                                    }`}
                            >
                                {/* Text Content */}
                                <div className="flex-1 py-10 lg:py-24">
                                    <div className="space-y-4 md:space-y-6 text-center lg:text-left">
                                        <h2 className="font-serif text-[28px] md:text-[40px] lg:text-[52px] xl:text-[64px] text-gray-900 font-medium leading-tight">
                                            {section.title}
                                        </h2>
                                        <p className="text-[14px] sm:text-[15px] md:text-base lg:text-[20px] xl:text-[24px] text-black font-satoshi leading-relaxed">
                                            {section.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Spacer for Desktop Image */}
                                <div className="flex-1 hidden lg:block h-full lg:min-h-[400px] xl:min-h-[620px]">
                                    {/* Empty div to preserve space opposite to text */}
                                </div>
                            </div>
                        </div>

                        {/* Mobile Image - Stacked below text */}
                        <div className="lg:hidden w-full relative h-[300px] sm:h-[400px] md:h-[500px]">
                            <Image
                                src={section.image}
                                alt={section.alt}
                                fill
                                className="object-cover"
                                sizes="100vw"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Timeline;
