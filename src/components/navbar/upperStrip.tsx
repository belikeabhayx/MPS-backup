import { getLanguage } from '@/lib/api/language';
import { getDictionary } from '@/lib/i18n/getDictionary';

const UpperStrip = async () => {
  const lang = await getLanguage();
  const dict = await getDictionary(lang);

  return (
    <div className='hidden lg:flex h-[27px] text-white bg-black justify-center items-center font-normal'>{dict.upperStrip.freeShipping}</div>
  )
}

export default UpperStrip