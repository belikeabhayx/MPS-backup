import Image from "next/image";

const Timeline = () => {
    const sections = [
        {
            title: "How we work",
            description:
                "We believe in making the process as easy and stress-free as possible for our customers. Our webshop is designed to provide a seamless browsing and shopping experience, with detailed product descriptions and clear pricing. If you're unsure about a part or need assistance, our friendly and knowledgeable team is just a call or email away. We're here to guide you through every step, from selecting the right part to ensuring it's installed and functioning correctly.",
            image: "/car.jpg", // Placeholder - Factory/Warehouse image
            alt: "Forklift in warehouse",
        },
        {
            title: "What we do",
            description:
                "We believe in making the process as easy and stress-free as possible for our customers. Our webshop is designed to provide a seamless browsing and shopping experience, with detailed product descriptions and clear pricing. If you're unsure about a part or need assistance, our friendly and knowledgeable team is just a call or email away. We're here to guide you through every step, from selecting the right part to ensuring it's installed and functioning correctly.",
            image: "/car.jpg", // Placeholder - Another warehouse/industrial image
            alt: "Forklift moving cargo",
        },
        {
            title: "Our vision",
            description:
                "We believe in making the process as easy and stress-free as possible for our customers. Our webshop is designed to provide a seamless browsing and shopping experience, with detailed product descriptions and clear pricing. If you're unsure about a part or need assistance, our friendly and knowledgeable team is just a call or email away. We're here to guide you through every step, from selecting the right part to ensuring it's installed and functioning correctly.",
            image: "/car.jpg", // Placeholder
            alt: "Forklift in warehouse side view",
        },
    ];

    return (
        <section className="bg-white py-16 lg:py-24">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
                {/* Intro */}
                <div className="mb-20 text-center">
                    <p className="mx-auto font-medium leading-relaxed text-black text-[24px] md:text-3xl font-satoshi">
                        MarinePartSystem (MPS) began with a practical need and a clear mission:
                        <br className="hidden md:block" />
                        to make it more affordable to repair and maintain marine diesel engines
                    </p>
                </div>

                {/* Sections */}
                <div className="space-y-24">
                    {sections.map((section, index) => (
                        <div
                            key={index}
                            className={`flex flex-col items-center gap-12 lg:flex-row ${index % 2 === 1 ? "lg:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Text Content */}
                            <div className="flex-1 space-y-6 text-center lg:text-left">
                                <h2 className="font-serif text-4xl text-gray-900 text-[32px] md:text-[64px] font-medium">
                                    {section.title}
                                </h2>
                                <p className="text-[14px] md:text-2xl text-black font-satoshi">
                                    {section.description}
                                </p>
                            </div>

                            {/* Image */}
                            <div className="w-full lg:w-auto">
                                <div className="relative w-full md:w-[618px] h-[620px] overflow-hidden shadow-lg mx-auto">
                                    <Image
                                        src={section.image}
                                        alt={section.alt}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Timeline;
