import PartsFinder from "./PartsFinder";
import CategoryCard from "./CategoryCard";
import Image from "next/image";
import { resolveLanguage } from '@/lib/api/language';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { translateCategoryHref } from '@/lib/i18n-utils';

export default async function Hero({ lang }: { lang?: string } = {}) {
  const resolvedLang = await resolveLanguage(lang);
  const dict = await getDictionary(resolvedLang);
  return (
    <section className="max-w-7xl mx-auto px-4 py-4 lg:py-16 xl:py-10">
      <div className="flex flex-col lg:flex-row justify-center gap-3">
        {/* Left Cards */}
        <div className="relative rounded-[7px] overflow-hidden shadow-lg w-full min-h-[506px] lg:flex-3 xl:flex-none xl:w-[747px] lg:h-[506px] shrink-0">
          <Image
            src="/hero/right.webp"
            alt="Warehouse"
            fill
            className="object-cover"
            priority
            fetchPriority="high"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 50vw"
            quality={80}
          />

          <div className="relative z-10 bg-black/40 p-4 h-full flex flex-col justify-between">
            <div>
              <p className="text-xs md:text-sm tracking-widest text-white uppercase font-satoshi font-bold mt-4">
                {dict.home.hero.tagline}
              </p>
              <h1 className={`text-[24px] font-bold text-white mt-2 font-serif mb-5 lg:mb-0 ${resolvedLang === 'en' ? 'md:text-[40px]' : 'md:text-[32px]'}`}>
                {dict.home.hero.title}
              </h1>
            </div>

            <PartsFinder dict={{ partsFinder: dict.partsFinder }} />
          </div>
        </div>

        {/* Right Cards */}
        <div className="flex flex-col gap-[14px] w-full lg:flex-2 xl:flex-none xl:w-[486px]">
          <div className="flex flex-row gap-3 w-full">
            <div className="flex-1 min-w-0">
              <CategoryCard
                title={dict.home.hero.engineParts}
                description={dict.home.hero.enginePartsDesc}
                href={translateCategoryHref("/product-category/engine-parts", resolvedLang)}
                shopNowText={dict.common?.shopNow}
                lang={resolvedLang}
              />
            </div>

            <div className="flex-1 min-w-0">
              <CategoryCard
                title={dict.home.hero.serviceParts}
                description={dict.home.hero.servicePartsDesc}
                href={translateCategoryHref("/product-category/engine-service-parts", resolvedLang)}
                shopNowText={dict.common?.shopNow}
                lang={resolvedLang}
              />
            </div>
          </div>

          <CategoryCard title={dict.home.hero.engine} large href={translateCategoryHref("/product-category/engines", resolvedLang)} shopNowText={dict.common?.shopNow} lang={resolvedLang} />
        </div>
      </div>
    </section>
  );
}
