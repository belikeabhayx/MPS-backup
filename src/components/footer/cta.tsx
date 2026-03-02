import Image from 'next/image'

interface CTAProps {
  background?: string;
  lang?: string;
}

import { getDictionary } from '@/lib/i18n/getDictionary';

const CTA = async ({ background = '#F57C00', lang = 'en' }: CTAProps) => {
  const dict = await getDictionary(lang);
  return (
    <div className="container mx-auto px-4 absolute -top-92 md:-top-60 left-1/2 -translate-x-1/2 z-20 max-w-7xl h-[286px]">
      <div
        className="rounded-lg p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 shadow-xl w-full mx-auto overflow-hidden"
        style={{ background }}
      >
        {/* Image Section */}
        <div className="shrink-0 relative w-32 h-32 md:w-48 md:h-48">
          {/* Circle Image Wrapper - Using a placeholder color since we don't have the image */}
          <div className="w-full h-full rounded-full overflow-hidden relative">
            <Image
              src="/footer/pic.avif"
              alt="Support"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Text Section */}
        <div className="flex-1 text-center md:text-left space-y-4">
          <h2 className="text-2xl md:text-4xl font-serif text-[#1E2548] leading-tight">
            {dict.footer.cta.title}
          </h2>
          <p className="text-[#000000] text-sm md:text-base max-w-2xl font-satoshi">
            {dict.footer.cta.description}
          </p>
          <div className="flex flex-wrap gap-4 md:gap-8 justify-center md:justify-start pt-2 font-satoshi">
            <a href="tel:+31682439981" className={`bg-[#263586] text-white py-3 rounded-lg font-medium hover:bg-blue-900 transition-colors ${lang === 'en' ? 'px-8 text-base' : 'px-4 md:px-8 text-sm md:text-base'}`}>
              {dict.footer.cta.primaryButton}
            </a>
            <a href="mailto:info@marinepartsystem.com" className={`bg-white text-[#1E2548] py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors ${lang === 'en' ? 'px-8 text-base' : 'px-4 md:px-8 text-sm md:text-base'}`}>
              {dict.footer.cta.secondaryButton}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CTA