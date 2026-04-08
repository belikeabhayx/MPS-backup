import ProductPage from './_components/product'
import Overview from './_components/overview'
import Feedback from './_components/feedback'
import ContactUs from '@/components/contactUs/ContactUs'
import NormalFooter from '@/components/footer/footer'
import SuggestedProduct from './_components/suggestedProduct'
import Navbar from '@/components/navbar/navbar'
import NavMenu from '@/components/navbar/client-nav-menu'
import { fetchProductBySlug, fetchProducts, fetchFeaturedProducts } from '@/lib/api/products'
import { fetchReviewsByProductId } from '@/lib/api/reviews'
import { getDynamicNavMenu } from '@/components/navbar/nav-utils'
import { getDictionary } from '@/lib/i18n/getDictionary'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.marinesparepartssystem.com';

interface PageProps {
    params: Promise<{
        locale: string
        slug: string
    }>
}

// Enable dynamic params for ISR fallback
export const dynamicParams = true;

// Revalidate every hour for ISR
export const revalidate = 3600;

/**
 * Generate static params for popular products at build time
 * This improves initial page load and SEO
 */
export async function generateStaticParams() {
    try {
        // Fetch top products for static generation - default to 'en' for static generation
        const { products } = await fetchProducts('', 1, 50, undefined, undefined, undefined, undefined, 'date', 'desc', [], 'en');

        // Generate params for each locale and product combination
        const locales = ['en', 'de', 'es', 'nl'];
        const params: { locale: string; slug: string }[] = [];

        for (const locale of locales) {
            for (const product of products) {
                if (product.slug) {
                    params.push({ locale, slug: product.slug });
                }
            }
        }

        return params;
    } catch (error) {
        console.error('Error generating static params for products:', error);
        return [];
    }
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
    const params = await props.params;
    const product = await fetchProductBySlug(params.slug, params.locale)

    if (!product) {
        notFound();
    }

    const cleanDescription = product.shortDescription
        ? product.shortDescription.replace(/<[^>]*>?/gm, '').slice(0, 160)
        : product.description?.replace(/<[^>]*>?/gm, '').slice(0, 160) || `Buy ${product.title} at MarineSpareParts.com.`;

    const productUrl = `${BASE_URL}/product/${params.slug}`;
    const productImage = product.images?.[0] || '/og-image.jpg';

    return {
        title: product.title,
        description: cleanDescription,
        keywords: [
            product.title,
            'marine spare parts',
            'buy marine parts',
            ...(product.brands?.map((b) => b.name) || []),
        ],
        alternates: { canonical: productUrl },
        openGraph: {
            title: `${product.title} | MarineSpareParts.com`,
            description: cleanDescription,
            url: productUrl,
            type: 'website',
            images: [{ url: productImage, width: 800, height: 800, alt: product.title }],
            siteName: 'MarineSpareParts.com',
        },
        twitter: {
            card: 'summary_large_image',
            title: `${product.title} | MarineSpareParts.com`,
            description: cleanDescription,
            images: [productImage],
        },
    }
}

const Page = async (props: PageProps) => {
    const params = await props.params;
    const [product, dict, menuItems] = await Promise.all([
        fetchProductBySlug(params.slug, params.locale),
        getDictionary(params.locale),
        getDynamicNavMenu(params.locale)
    ]);

    if (!product) {
        return notFound()
    }

    const productUrl = `${BASE_URL}/product/${params.slug}`;
    const productImage = product.images?.[0] || '/og-image.jpg';
    const cleanDescription = product.shortDescription
        ? product.shortDescription.replace(/<[^>]*>?/gm, '').slice(0, 160)
        : product.description?.replace(/<[^>]*>?/gm, '').slice(0, 160) || '';

    const productSchema = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.title,
        description: cleanDescription,
        image: Array.isArray(product.images) ? product.images : [productImage],
        url: productUrl,
        sku: product.sku || params.slug,
        brand: {
            '@type': 'Brand',
            name: product.brands?.[0]?.name || 'MarineSpareParts.com',
        },
        offers: {
            '@type': 'Offer',
            url: productUrl,
            priceCurrency: 'EUR',
            price: product.price || '0',
            availability: product.stockStatus === 'instock'
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
            seller: {
                '@type': 'Organization',
                name: 'MarineSpareParts.com',
            },
        },
    };

    // Fetch related products based on first category
    const categoryId = product.categories?.[0]?.id;
    let relatedProducts: any[] = [];

    if (categoryId) {
        const { products } = await fetchProducts('', 1, 6, categoryId, undefined, undefined, undefined, 'date', 'desc', [], params.locale);
        // Exclude the current product
        relatedProducts = products.filter(p => p.id !== product.id).slice(0, 5);
    }

    // Fallback to featured products if no related category products
    if (relatedProducts.length === 0) {
        const { products } = await fetchFeaturedProducts(6, params.locale);
        relatedProducts = products.filter(p => p.id !== product.id).slice(0, 5);
    }

    // Fetch product reviews (numeric id comes from ProductResult.id which is a string)
    const productNumericId = parseInt(product.id, 10);
    const reviews = isNaN(productNumericId) ? [] : await fetchReviewsByProductId(productNumericId);

    return (
        <div>
            <JsonLd data={productSchema} />
            <Navbar lang={params.locale} />
            <div className='hidden md:block'>
                <NavMenu items={menuItems} currentLang={params.locale} />
            </div>
            <ProductPage product={product} dict={dict} />
            <Overview product={product} dict={dict} />
            {relatedProducts.length > 0 && <SuggestedProduct relatedProducts={relatedProducts} dict={dict} />}
            <Feedback dict={dict} reviews={reviews} productId={productNumericId} locale={params.locale} />
            <ContactUs productName={product.title} />
            <NormalFooter lang={params.locale} />
        </div>
    )
}

export default Page
