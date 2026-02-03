import { Heart, ShoppingCart, User, Search } from "lucide-react";
import MobileNavbar from "./mobNavbar";
import Link from "next/link";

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
          <div className="relative hidden md:block h-[39px] w-[337px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search your product"
              className="w-full rounded-md border bg-gray-50 py-2 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-6 text-blue-900 h-[24px] w-[112px]">
            <button className="hover:text-blue-600">
              <User className="h-5 w-5" />
            </button>

            <button className="hover:text-blue-600">
              <Heart className="h-5 w-5" />
            </button>

            <button className="relative hover:text-blue-600">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-xs text-white">
                0
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navbar */}
      <MobileNavbar />
    </header>
  );
}
