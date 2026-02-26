import CartClient from './client'
import NormalFooter from '@/components/footer/footer'
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";

export default function CartPage() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu />
            </div>

            <CartClient />

            <NormalFooter />
        </div>
    )
}
