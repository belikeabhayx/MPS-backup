import Link from 'next/link'

interface BreadcrumbProps {
    currentCategory?: { name: string; slug?: string } | null;
}

const Breadcrumb = ({ currentCategory }: BreadcrumbProps) => {
    return (
        <div className="py-2 relative z-10">
            <nav aria-label="Breadcrumb">
                <ol className="text-sm text-slate-500 font-satoshi flex items-center flex-wrap">
                    <li>
                        <Link href="/" className="hover:text-slate-800 transition-colors pointer-events-auto inline-block py-1">
                            Home
                        </Link>
                    </li>
                    <li className="mx-2 text-slate-400">/</li>
                    {currentCategory ? (
                        <>
                            <li>
                                <Link href="/product-category" className="hover:text-slate-800 transition-colors pointer-events-auto inline-block py-1">
                                    Product Category
                                </Link>
                            </li>
                            <li className="mx-2 text-slate-400">/</li>
                            <li className="text-slate-800 font-medium" aria-current="page">{currentCategory.name}</li>
                        </>
                    ) : (
                        <li className="text-slate-800 font-medium" aria-current="page">Product Category</li>
                    )}
                </ol>
            </nav>
        </div>
    )
}

export default Breadcrumb
