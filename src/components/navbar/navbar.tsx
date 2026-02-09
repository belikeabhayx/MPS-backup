import { Heart, ShoppingCart, User } from "lucide-react";
import { Suspense } from "react";
import MobileNavbar from "./mobNavbar";
import SearchInput from "./search-input";
import Link from "next/link";
import CartIndicator from "./cart-indicator";
import CartSheet from "../cart/cart-sheet";

export default function Navbar() {
  return (
    <header className="w-full border-b bg-white md:h-[78px]">
      <div className="hidden md:flex mx-auto h-[78px] max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/">
            <img
              src="/logo.png"
              alt="MPS"
              className="h-[53px] w-[132px]"
            />
          </Link>
        </div>

        <div className="flex items-center gap-6">
          {/* Search */}
          <Suspense fallback={<div className="w-[337px] h-[39px]" />}>
            <SearchInput />
          </Suspense>

          {/* Icons */}
          <div className="flex items-center gap-6 text-blue-900 h-[24px] w-[112px]">
            <button className="hover:text-blue-600">
              <User className="h-5 w-5" />
            </button>

            <button className="hover:text-blue-600">
              <Heart className="h-5 w-5" />
            </button>

            <CartIndicator />
          </div>
        </div>
      </div>

      {/* Mobile Navbar */}
      <Suspense fallback={<div className="h-[60px]" />}>
        <MobileNavbar />
      </Suspense>
      <CartSheet />
    </header>
  );
}
