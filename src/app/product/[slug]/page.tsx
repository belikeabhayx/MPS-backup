import ProductPage from '../_components/product'
import Overview from '../_components/overview'
import Feedback from '../_components/feedback'
import ContactUs from '../_components/contactUs'
import NormalFooter from '@/components/footer/footer'
import SuggestedProduct from '../_components/suggestedProduct'
import Navbar from '@/components/navbar/navbar'
import NavMenu from '@/components/navbar/nav-menu'
import { fetchProductBySlug } from '@/lib/api'
import { notFound } from 'next/navigation'

interface PageProps {
    params: Promise<{
        slug: string
    }>
}

const Page = async (props: PageProps) => {
    const params = await props.params;
    const product = await fetchProductBySlug(params.slug)

    if (!product) {
        return notFound()
    }

    return (
        <div>
            <Navbar />
            <div className='hidden md:block'>
                <NavMenu />
            </div>
            <ProductPage product={product} />
            <Overview />
            <SuggestedProduct />
            <Feedback />
            <ContactUs />
            <NormalFooter />
        </div>
    )
}

export default Page
