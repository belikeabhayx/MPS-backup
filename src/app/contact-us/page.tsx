import Navbar from '@/components/navbar/navbar'
import ContactUsPage from './_components/contactUs'
import NavMenu from '@/components/navbar/nav-menu'
import NormalFooter from '@/components/footer/footer'
import ContactUs from '../product/_components/contactUs'
import { MapSection } from './_components/map'

const page = () => {
    return (
        <div>
            <Navbar />
            <NavMenu />
            <ContactUsPage />
            <MapSection />
            <ContactUs />
            <NormalFooter />
        </div>
    )
}

export default page