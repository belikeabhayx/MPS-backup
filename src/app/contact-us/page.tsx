import Navbar from '@/components/navbar/navbar'
import ContactUsPage from './_components/contactUs'
import NavMenu from '@/components/navbar/nav-menu'
import NormalFooter from '@/components/footer/footer'
import { MapSection } from './_components/map'
import UpperStrip from "@/components/navbar/upperStrip";
import TestiCard from './_components/testiCard'
import Check from './_components/check'

const page = () => {
    return (
        <div>
            <UpperStrip />
            <Navbar />
            <NavMenu />
            <ContactUsPage />
            <TestiCard />
            <div className='bg-[#F7F8FB]'> <MapSection /></div>
            <Check />
            <NormalFooter />
        </div>
    )
}

export default page