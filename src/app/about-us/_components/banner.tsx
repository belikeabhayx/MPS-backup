export default function Banner() {
    return (
        <section className="relative w-full h-[709px] overflow-hidden bg-[#0a1023] pt-20 text-white lg:pt-32 mb-72  ">
            {/* Background Image Layer */}
            <div className="absolute inset-0 z-0">
                {/* Base dark color */}
                <div className="absolute inset-0 bg-[#0a1023]" />
                {/* Image placeholder - darker and blended */}
                <img
                    src="/hero/right.jpg"
                    alt="Background"
                    className="h-full w-full object-cover opacity-90"
                />
                {/* Gradient Overlays for depth */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0a1023] via-[#0a1023]/80 to-[#0a1023]" />
            </div>

            <div className="container relative z-10 mx-auto h-full flex flex-col justify-center px-6 md:px-12 lg:px-24">
                <div className="max-w-4xl -mt-20">
                    <h1 className="mb-8 font-serif text-[64px] font-medium tracking-tight md:text-6xl lg:text-7xl">
                        About us
                    </h1>
                    <p className="max-w-3xl text-xl leading-relaxed text-gray-200 md:text-xl md:leading-8 font-satoshi font-medium">
                        MarinePartSystem (MPS) began with a practical need and a clear
                        mission: to make it more affordable to repair and maintain marine
                        diesel engines — especially Volvo Penta — without sacrificing
                        quality. As a trusted Marine Parts Supplier, we are dedicated to
                        delivering reliable, cost-effective solutions for boat owners and
                        marine professionals worldwide.
                    </p>
                </div>
            </div>
        </section>
    );
}
