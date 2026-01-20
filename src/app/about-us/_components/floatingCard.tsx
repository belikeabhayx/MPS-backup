import React from 'react'

const cardData = [
    {
        title: "How We Work",
        description: "We believe in making the process as easy and stress-free as possible for our customers. Our webshop is designed to provide a seamless browsing and shopping experience, with detailed product descriptions and clear pricing. If you’re unsure about a part or need assistance, our friendly and knowledgeable team is just a call or email away."
    },
    {
        title: "What We Do",
        description: "At Marinepartsystem, we specialize in sourcing, inspecting, and providing a wide range of parts for diesel and petrol engines. Our inventory includes new, used, and refurbished parts, all meticulously inspected for wear and leaks. This ensures that every product we offer is in excellent condition and ready to perform."
    },
    {
        title: "Our Vision",
        description: "We aim to be the most trusted and reliable source for marine engine parts, known for our dedication to quality, innovation, and customer satisfaction. As we grow, we’re committed to expanding our inventory, improving our services, and building lasting relationships with our customers worldwide."
    }
];

const FloatingCard = () => {
    return (
        <section className="w-full">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8 justify-items-center">
                    {cardData.map((card, index) => (
                        <div key={index} className="flex flex-col w-[373px] h-[350px] rounded-3xl bg-[#263586] p-8 text-white shadow-xl transition-transform hover:-translate-y-1 md:p-9">
                            <h2 className="mb-4 font-serif text-[32px] font-medium md:mb-6 md:text-4xl">
                                {card.title}
                            </h2>
                            <p className="flex-1 text-[16px] text-gray-200 md:text-base font-satoshi">
                                {card.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FloatingCard