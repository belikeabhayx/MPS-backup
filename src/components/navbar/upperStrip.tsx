import { resolveLanguage } from '@/lib/api/language';
import { getDictionary } from '@/lib/i18n/getDictionary';

const UpperStrip = async ({ lang }: { lang?: string }) => {
  const resolvedLang = await resolveLanguage(lang);
  const dict = await getDictionary(resolvedLang);

  return (
    <div className='hidden lg:flex h-[27px] text-white bg-black justify-center items-center font-normal'>{dict.upperStrip.freeShipping}</div>
  )
}

export default UpperStrip