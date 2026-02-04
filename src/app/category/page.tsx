import FilterSidebar from '@/app/category/_components/FilterSidebar'
import ProductCard from '@/components/category/ProductCard'
import Pagination from '@/app/category/_components/Pagination'
import SortDropdown from '@/app/category/_components/SortDropdown'
import Review from '@/app/category/_components/review'
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";
import NormalFooter from '@/components/footer/footer';
import ContactUs from '../product/_components/contactUs';
import MobileFilterBar from './_components/MobileFilterBar';
import Footer from '@/components/footer/homeFooter'
// Mock Data matching the image
const products = [
    {
        id: "1",
        title: "Volvo Penta Zinc Anode | 855105",
        price: 11.95,
        originalPrice: 13.95,
        image: "/product.png", // Need to ensure these exist or use placeholders
        condition: "New" as const,
        isOnSale: true,
        salePercentage: 10,
        availability: "Available on backorder | Shipped in 3-4 days"
    },
    {
        id: "2",
        title: "Volvo Penta Zinc Anode | 855105",
        price: 11.95,
        originalPrice: 13.95,
        image: "/product.png",
        condition: "New" as const,
        isOnSale: true,
        salePercentage: 10,
        availability: "Available on backorder | Shipped in 3-4 days"
    },
    {
        id: "3",
        title: "Volvo Penta Zinc Anode | 855105",
        price: 11.95,
        originalPrice: 13.95,
        image: "/product.png",
        condition: "New" as const,
        isOnSale: true,
        salePercentage: 10,
        availability: "Available on backorder | Shipped in 3-4 days"
    },
    {
        id: "4",
        title: "Volvo Penta Zinc Anode | 855105",
        price: 11.95,
        originalPrice: 13.95,
        image: "/product.png",
        condition: "New" as const,
        isOnSale: true,
        salePercentage: 10,
        availability: "Available on backorder | Shipped in 3-4 days"
    },
    {
        id: "5",
        title: "Volvo Penta Zinc Anode | 855105",
        price: 11.95,
        originalPrice: 13.95,
        image: "/product.png",
        condition: "New" as const,
        isOnSale: true,
        salePercentage: 10,
        availability: "Available on backorder | Shipped in 3-4 days"
    },
    {
        id: "6",
        title: "Volvo Penta Zinc Anode | 855105",
        price: 11.95,
        originalPrice: 13.95,
        image: "/product.png",
        condition: "New" as const,
        isOnSale: true,
        salePercentage: 10,
        availability: "Available on backorder | Shipped in 3-4 days"
    },
]

const CategoryPage = () => {
    return (
        <>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu />
            </div>
            <div className="bg-white min-h-screen pb-20 mt-10">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

                        {/* Sidebar - Desktop (Hidden on mobile usually or drawer, but kept simple here as per strict design request first) */}
                        <div className="hidden lg:block w-72 shrink-0">
                            {/* BREADCRUMB MOCK (Visual only per design) */}
                            <div className="container mx-auto px-4 py-4 max-w-7xl">
                                <p className="text-sm text-slate-400 font-satoshi">
                                    Home / Engine service parts / <span className="text-slate-600">Oil Filters</span>
                                </p>
                            </div>
                            <FilterSidebar />
                        </div>

                        {/* Main Content */}
                        <div className="flex-1">
                            {/* Header Section */}
                            <div className="mb-10">
                                <h1 className="text-2xl md:text-5xl font-serif text-[#3b4b8c] mb-4 font-medium">Around the engine</h1>
                                <p className="text-[#00000099] text-sm md:text-lg font-medium leading-relaxed font-medium max-w-3xl font-satoshi">
                                    Oil filters for Volvo Penta, Yanmar, Vetus, Nanni and other marine diesel engines. Use the filters to
                                    quickly find the correct filter for your engine and keep your oil system in top condition.
                                </p>
                            </div>

                            {/* Sort Controls */}
                            <SortDropdown />

                            {/* Product Grid */}
                            <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
                                {products.map((product) => (
                                    <ProductCard key={product.id} {...product} />
                                ))}
                            </div>

                            <MobileFilterBar />

                            {/* Pagination */}
                            <Pagination />
                        </div>
                    </div>
                </div>
            </div>
            <Review />
            <div className='hidden md:block'>
                <ContactUs />
            </div>
            <div className="hidden md:block">
                <NormalFooter />
            </div>
            <div className="block md:hidden">
                <Footer />
            </div>
        </>
    )
}

export default CategoryPage