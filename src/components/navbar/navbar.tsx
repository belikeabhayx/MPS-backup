import { Suspense } from "react";
import Image from "next/image";
import MobileNavbar from "./mobNavbar";
import SearchInput from "./search-input";
import Link from "next/link";
import CartIndicator from "./cart-indicator";
import CartSheet from "../cart/cart-sheet";
import AuthButton from "./AuthButton";
import LanguageSwitcher from "./language-switcher";
import { resolveLanguage } from "@/lib/api/language";
import { getDynamicNavMenu } from "./nav-utils";
import { getDictionary } from "@/lib/i18n/getDictionary";

export default async function Navbar({ lang }: { lang?: string } = {}) {
  const currentLang = await resolveLanguage(lang);
  const dict = await getDictionary(currentLang);
  const menuItems = await getDynamicNavMenu(currentLang, dict);

  return (
    <header className="relative z-50 w-full border-b bg-white lg:h-[78px]">
      <div className="hidden lg:flex mx-auto h-[78px] max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="MPS"
              width={132}
              height={53}
              className="h-[53px] w-[132px]"
              priority
            />
          </Link>
        </div>

        <div className="flex items-center gap-6">

          {/* Language Selector */}
          <LanguageSwitcher currentLang={currentLang} />

          {/* Search */}
          <Suspense fallback={<div className="w-[337px] h-[39px]" />}>
            <SearchInput placeholder={dict.nav.searchPlaceholder} />
          </Suspense>

          {/* Icons */}
          <div className="flex items-center gap-6 text-blue-900">
            <AuthButton />

            {/* <button className="hover:text-blue-600">
              <Heart className="h-5 w-5" />
            </button> */}

            <CartIndicator />
          </div>
        </div>
      </div>

      {/* Mobile Navbar */}
      <Suspense fallback={<div className="h-[60px]" />}>
        <MobileNavbar items={menuItems} currentLang={currentLang} dict={{ nav: { searchPlaceholder: dict.nav?.searchPlaceholder } }} />
      </Suspense>
      <CartSheet />
    </header>
  );
}
