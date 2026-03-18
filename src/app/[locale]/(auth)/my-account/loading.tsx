import { Skeleton } from "@/components/ui/skeleton";

export function AccountSidebarSkeleton() {
    return (
        <aside className="w-full md:w-64 bg-white rounded-[8px] shadow-sm border border-border overflow-hidden h-fit">
            <div className="p-4 border-b border-border">
                <Skeleton className="h-6 w-32" />
            </div>
            <nav className="flex flex-col p-2">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex items-center gap-3 px-4 py-3 mb-1">
                        <Skeleton className="h-5 w-5 rounded" />
                        <Skeleton className="h-4 w-24" />
                    </div>
                ))}
            </nav>
        </aside>
    );
}

export function ProfileCardSkeleton() {
    return (
        <div className="bg-white rounded-[8px] shadow-sm border border-border p-6 flex flex-col items-center text-center h-full">
            <Skeleton className="w-24 h-24 rounded-full mb-4" />
            <Skeleton className="h-6 w-40 mb-2" />
            <Skeleton className="h-4 w-32 mb-4" />
            <Skeleton className="h-4 w-28" />
        </div>
    );
}

export function AddressCardSkeleton() {
    return (
        <div className="bg-white rounded-[8px] shadow-sm border border-border p-6 h-full flex flex-col">
            <div className="mb-4">
                <Skeleton className="h-3 w-24 mb-2" />
                <Skeleton className="h-5 w-48 mb-2" />
                <div className="space-y-2 mt-3">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                </div>
            </div>
            <div className="mt-auto pt-4">
                <Skeleton className="h-4 w-24" />
            </div>
        </div>
    );
}

export function RecentOrdersSkeleton() {
    return (
        <div className="bg-white rounded-[8px] shadow-sm border border-border">
            <div className="flex items-center justify-between p-6 border-b border-border">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-20" />
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-[#F2F2F2] text-muted-foreground uppercase text-xs font-medium">
                        <tr>
                            <th className="px-6 py-4"><Skeleton className="h-3 w-16" /></th>
                            <th className="px-6 py-4"><Skeleton className="h-3 w-12" /></th>
                            <th className="px-6 py-4"><Skeleton className="h-3 w-16" /></th>
                            <th className="px-6 py-4"><Skeleton className="h-3 w-16" /></th>
                            <th className="px-6 py-4 text-right"><Skeleton className="h-3 w-16" /></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {[...Array(3)].map((_, i) => (
                            <tr key={i}>
                                <td className="px-6 py-4"><Skeleton className="h-4 w-20" /></td>
                                <td className="px-6 py-4"><Skeleton className="h-4 w-24" /></td>
                                <td className="px-6 py-4"><Skeleton className="h-4 w-28" /></td>
                                <td className="px-6 py-4"><Skeleton className="h-4 w-16" /></td>
                                <td className="px-6 py-4 text-right"><Skeleton className="h-4 w-24" /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export function OrdersListSkeleton() {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-border">
            <div className="flex items-center justify-between p-6 border-b border-border">
                <Skeleton className="h-6 w-32" />
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted text-muted-foreground uppercase text-xs font-medium">
                        <tr>
                            <th className="px-6 py-4"><Skeleton className="h-3 w-16" /></th>
                            <th className="px-6 py-4"><Skeleton className="h-3 w-12" /></th>
                            <th className="px-6 py-4"><Skeleton className="h-3 w-16" /></th>
                            <th className="px-6 py-4"><Skeleton className="h-3 w-16" /></th>
                            <th className="px-6 py-4 text-right"><Skeleton className="h-3 w-16" /></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {[...Array(5)].map((_, i) => (
                            <tr key={i}>
                                <td className="px-6 py-4"><Skeleton className="h-4 w-20" /></td>
                                <td className="px-6 py-4"><Skeleton className="h-4 w-24" /></td>
                                <td className="px-6 py-4"><Skeleton className="h-4 w-28" /></td>
                                <td className="px-6 py-4"><Skeleton className="h-4 w-16" /></td>
                                <td className="px-6 py-4 text-right"><Skeleton className="h-4 w-24" /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export function OrderDetailSkeleton() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="space-y-2">
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-32" />
                </div>
                <Skeleton className="h-8 w-24" />
            </div>
            
            {/* Status and Date Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[...Array(3)].map((_, i) => (
                    <div key={i} className="bg-white rounded-lg border border-border p-4 space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-6 w-32" />
                    </div>
                ))}
            </div>
            
            {/* Order Items Table */}
            <div className="bg-white rounded-lg border border-border">
                <div className="p-4 border-b border-border">
                    <Skeleton className="h-5 w-40" />
                </div>
                <div className="p-4 space-y-4">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="flex items-center gap-4">
                            <Skeleton className="h-16 w-16 rounded" />
                            <div className="flex-1 space-y-2">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-3 w-1/2" />
                            </div>
                            <Skeleton className="h-4 w-16" />
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Billing and Shipping */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[...Array(2)].map((_, i) => (
                    <div key={i} className="bg-white rounded-lg border border-border p-4 space-y-3">
                        <Skeleton className="h-5 w-32" />
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function EditFormSkeleton() {
    return (
        <form className="space-y-8 max-w-3xl">
            {/* Name fields - 2 column grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-12 w-full" />
                </div>
                <div className="space-y-2">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-12 w-full" />
                </div>
            </div>
            
            {/* Username and Display name - 2 column grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-12 w-full bg-gray-100" />
                    <Skeleton className="h-3 w-3/4" />
                </div>
                <div className="space-y-2">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-3 w-full" />
                </div>
            </div>
            
            {/* Email field - full width */}
            <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-12 w-full" />
            </div>
            
            {/* Password section */}
            <div className="pt-6">
                <Skeleton className="h-6 w-40 mb-6" />
                
                <div className="space-y-6">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-40" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-36" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                </div>
            </div>
            
            {/* Submit button */}
            <div className="pt-4">
                <Skeleton className="h-12 w-32 rounded-md" />
            </div>
        </form>
    );
}

export function AccountPageSkeleton() {
    return (
        <>
            {/* Main Content */}
            <div className="container mx-auto max-w-7xl px-4 py-8 mb-72">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar */}
                    <div className="w-full md:w-64 shrink-0">
                        <AccountSidebarSkeleton />
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 space-y-8">
                        {/* Profile and Address Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="col-span-1">
                                <ProfileCardSkeleton />
                            </div>
                            <div className="col-span-1">
                                <AddressCardSkeleton />
                            </div>
                        </div>
                        
                        {/* Recent Orders */}
                        <div>
                            <RecentOrdersSkeleton />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export function OrdersPageSkeleton() {
    return (
        <div className="container mx-auto max-w-7xl px-4 py-8 mb-72">
            <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-64 shrink-0">
                    <AccountSidebarSkeleton />
                </div>
                <div className="flex-1">
                    <OrdersListSkeleton />
                </div>
            </div>
        </div>
    );
}

export function OrderDetailPageSkeleton() {
    return (
        <div className="container mx-auto max-w-7xl px-4 py-8 mb-72">
            <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                    <OrderDetailSkeleton />
                </div>
            </div>
        </div>
    );
}

export function EditAddressPageSkeleton() {
    return (
        <div className="space-y-8">
            {/* Page header */}
            <div className="space-y-2">
                <Skeleton className="h-8 w-32" />
                <Skeleton className="h-4 w-96" />
            </div>
            
            {/* Two address cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* First card */}
                <div className="bg-white rounded-[8px] shadow-sm border border-border p-6 h-full flex flex-col">
                    <div className="mb-4">
                        <Skeleton className="h-3 w-24 mb-2" />
                        <Skeleton className="h-5 w-48 mb-2" />
                        <div className="space-y-2 mt-3">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    </div>
                    <div className="mt-auto pt-4">
                        <Skeleton className="h-4 w-24" />
                    </div>
                </div>
                
                {/* Second card */}
                <div className="bg-white rounded-[8px] shadow-sm border border-border p-6 h-full flex flex-col">
                    <div className="mb-4">
                        <Skeleton className="h-3 w-24 mb-2" />
                        <Skeleton className="h-5 w-48 mb-2" />
                        <div className="space-y-2 mt-3">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    </div>
                    <div className="mt-auto pt-4">
                        <Skeleton className="h-4 w-24" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export function EditBillingAddressPageSkeleton() {
    return (
        <div className="space-y-8">
            {/* Back button and title */}
            <div className="flex items-center gap-4 mb-6">
                <Skeleton className="h-6 w-6 rounded" />
                <Skeleton className="h-8 w-48" />
            </div>
            
            {/* Billing Address Form */}
            <form className="space-y-6 max-w-2xl">
                {/* First and Last name grid */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                </div>
                
                {/* Company name */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-10 w-full" />
                </div>
                
                {/* Country */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-10 w-full" />
                </div>
                
                {/* Street address with 2 fields */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-10 w-full mb-2" />
                    <Skeleton className="h-10 w-full" />
                </div>
                
                {/* City */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-10 w-full" />
                </div>
                
                {/* State */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-10 w-full" />
                </div>
                
                {/* Postcode */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-10 w-full" />
                </div>
                
                {/* Phone */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-10 w-full" />
                </div>
                
                {/* Email */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-10 w-full" />
                </div>
                
                {/* Submit button */}
                <div className="pt-6">
                    <Skeleton className="h-12 w-32 rounded-md" />
                </div>
            </form>
        </div>
    );
}

export function EditShippingAddressPageSkeleton() {
    return (
        <div className="space-y-8">
            {/* Back button and title */}
            <div className="flex items-center gap-4 mb-6">
                <Skeleton className="h-6 w-6 rounded" />
                <Skeleton className="h-8 w-48" />
            </div>
            
            {/* Shipping Address Form */}
            <form className="space-y-6 max-w-2xl">
                {/* First and Last name grid */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                </div>
                
                {/* Company name */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-10 w-full" />
                </div>
                
                {/* Country */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-10 w-full" />
                </div>
                
                {/* Street address with 2 fields */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-10 w-full mb-2" />
                    <Skeleton className="h-10 w-full" />
                </div>
                
                {/* City */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-10 w-full" />
                </div>
                
                {/* State */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-10 w-full" />
                </div>
                
                {/* Postcode */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-10 w-full" />
                </div>
                
                {/* Submit button */}
                <div className="pt-6">
                    <Skeleton className="h-12 w-32 rounded-md" />
                </div>
            </form>
        </div>
    );
}

export function EditAccountPageSkeleton() {
    return (
        <div className="space-y-8">
            {/* Page title */}
            <div>
                <Skeleton className="h-8 w-40 mb-6" />
            </div>
            
            {/* Edit Account Form */}
            <form className="space-y-8 max-w-3xl">
                {/* Name fields - 2 column grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                </div>
                
                {/* Username and Display name - 2 column grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-12 w-full bg-gray-100" />
                        <Skeleton className="h-3 w-3/4" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-28" />
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-3 w-full" />
                    </div>
                </div>
                
                {/* Email field - full width */}
                <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-12 w-full" />
                </div>
                
                {/* Password section */}
                <div className="pt-6">
                    <Skeleton className="h-6 w-40 mb-6" />
                    
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-40" />
                            <Skeleton className="h-12 w-full" />
                        </div>
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-12 w-full" />
                        </div>
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-36" />
                            <Skeleton className="h-12 w-full" />
                        </div>
                    </div>
                </div>
                
                {/* Submit button */}
                <div className="pt-4">
                    <Skeleton className="h-12 w-32 rounded-md" />
                </div>
            </form>
        </div>
    );
}

// Default export for Next.js loading UI
export default function Loading() {
    return <AccountPageSkeleton />;
}
