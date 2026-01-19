import Navbar from '@/components/navbar/navbar'
import ContactUsPage from './_components/contactUs'
import NavMenu from '@/components/navbar/nav-menu'
import NormalFooter from '@/components/footer/footer'

const page = () => {
    return (
        <div>
            <Navbar />
            <NavMenu />
            <ContactUsPage />
            <NormalFooter />
        </div>
    )
}

export default page