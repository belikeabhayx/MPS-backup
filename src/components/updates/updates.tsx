import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { getLanguage } from '@/lib/api/language';
import { getDictionary } from '@/lib/i18n/getDictionary';

export default async function Updates() {
  const lang = await getLanguage();
  const dict = await getDictionary(lang);
  return (
    <div className="w-full max-w-[954px] min-h-[249px] flex justify-center bg-white mx-auto mt-8 md:mt-12 lg:mt-20 mb-12 md:mb-24 lg:mb-36 px-4 sm:px-6">
      <div className="bg-[#F8F9FF] border border-[#26358633] w-full rounded-2xl sm:rounded-3xl lg:rounded-[32px] px-6 sm:px-8 py-8 sm:py-10 lg:py-0 text-center flex flex-col items-center justify-center">
        <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-serif font-medium text-gray-950 mb-2 tracking-tight">
          {dict.home.updates.title}
        </h2>
        <p className="text-[#64748B] mb-6 max-w-lg text-sm sm:text-base font-normal leading-relaxed font-satoshi px-4">
          {dict.home.updates.desc}
        </p>
        <div className="bg-white rounded-full p-1 flex items-center w-full max-w-[420px] shadow-sm border border-gray-100 font-satoshi">
          <Input
            type="email"
            placeholder={dict.home.updates.placeholder}
            className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none bg-transparent text-gray-700 placeholder:text-gray-400 h-10 text-sm px-6 min-w-0 flex-1"
          />
          <Button className="rounded-full bg-[#313C87] hover:bg-[#253070] text-white px-6 h-10 text-sm font-normal whitespace-nowrap shadow-md transition-all">
            {dict.home.updates.button}
          </Button>
        </div>
      </div>
    </div>
  );
}
