import ProductPage from './_components/product'
import Overview from './_components/overview'
import Feedback from './_components/feedback'
import ContactUs from '@/components/contactUs/ContactUs'
import NormalFooter from '@/components/footer/footer'
import SuggestedProduct from './_components/suggestedProduct'
import Navbar from '@/components/navbar/navbar'
import NavMenu from '@/components/navbar/nav-menu'
import { fetchProductBySlug, fetchProducts } from '@/lib/api'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

interface PageProps {
    params: Promise<{
        slug: string
    }>
}

export async function generateMetadata(
    props: PageProps,
): Promise<Metadata> {
    const params = await props.params;
    const product = await fetchProductBySlug(params.slug)

    if (!product) {
        return {
            title: 'Product Not Found',
        }
    }

    return {
        title: `${product.title} | Marine Spare Parts`,
        description: product.shortDescription || product.description?.slice(0, 160) || `Buy ${product.title} at Marine Spare Parts.`,
        openGraph: {
            title: product.title,
            description: product.shortDescription || product.description?.slice(0, 160),
            images: product.images && product.images.length > 0 ? [product.images[0]] : [],
        }
    }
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
            <Overview product={product} /> {/* Passed product */}
            <SuggestedProduct />
            <Feedback />
            <ContactUs productName={product.title} /> {/* Passed product name */}
            <NormalFooter />
        </div>
    )
}

export default Page
