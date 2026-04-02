import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export interface CartItem {
    id: string
    title: string
    price: number
    image: string
    slug: string
    quantity: number
    stockQuantity: number | null
    stockStatus?: string  // 'instock', 'outofstock', 'backorder'
    availability?: string  // e.g., "Available on backorder"
    isOutOfStock?: boolean  // True only for products that are truly out of stock (not backorder)
}

interface CartStore {
    items: CartItem[]
    isOpen: boolean
    addToCart: (product: Omit<CartItem, 'quantity'>, quantity?: number) => void
    removeFromCart: (productId: string) => void
    updateQuantity: (productId: string, quantity: number) => void
    clearCart: () => void
    count: () => number
    openCart: () => void
    closeCart: () => void
    toggleCart: () => void
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,
            addToCart: (product, quantity = 1) => {
                // Check if product is truly out of stock (not available on backorder)
                if (product.isOutOfStock) {
                    return;
                }
                
                set((state) => {
                    const existingItem = state.items.find((item) => item.id === product.id)
                    
                    if (existingItem) {
                        // Calculate new quantity
                        const newQuantity = existingItem.quantity + quantity;
                        
                        // Only cap quantity if product has stock limits (not backorder)
                        if (existingItem.stockQuantity !== null && existingItem.stockQuantity > 0 && newQuantity > existingItem.stockQuantity) {
                            // Already at max stock - don't add more
                            if (existingItem.quantity >= existingItem.stockQuantity) {
                                return { ...state, isOpen: true };
                            }
                            // Cap to max stock
                            return {
                                ...state,
                                items: state.items.map((item) =>
                                    item.id === product.id
                                        ? { ...item, quantity: existingItem.stockQuantity! }
                                        : item
                                ),
                                isOpen: true
                            };
                        }
                        
                        // Update quantity
                        return {
                            ...state,
                            items: state.items.map((item) =>
                                item.id === product.id
                                    ? { ...item, quantity: newQuantity }
                                    : item
                            ),
                            isOpen: true
                        };
                    }
                    
                    // New item - check if truly out of stock
                    if (product.isOutOfStock) {
                        return { ...state, isOpen: true };
                    }
                    
                    // Only cap quantity if product has stock limits (stockQuantity > 0)
                    const actualQuantity = product.stockQuantity !== null && product.stockQuantity > 0
                        ? Math.min(quantity, product.stockQuantity) 
                        : quantity;
                    
                    return {
                        ...state,
                        items: [...state.items, { ...product, quantity: actualQuantity }],
                        isOpen: true
                    };
                })
            },
            removeFromCart: (productId) => {
                set((state) => ({
                    ...state,
                    items: state.items.filter((item) => item.id !== productId),
                }))
            },
            updateQuantity: (productId, quantity) => {
                if (quantity < 1) return;
                set((state) => ({
                    ...state,
                    items: state.items.map((item) => {
                        if (item.id === productId) {
                            // Only cap quantity if product has stock limits (stockQuantity > 0)
                            if (item.stockQuantity !== null && item.stockQuantity > 0 && quantity > item.stockQuantity) {
                                return item;
                            }
                            return { ...item, quantity };
                        }
                        return item;
                    }),
                }))
            },
            clearCart: () => {
                set({ items: [], isOpen: false })
            },
            count: () => {
                return get().items.reduce((acc, item) => acc + item.quantity, 0)
            },
            openCart: () => set((state) => ({ ...state, isOpen: true })),
            closeCart: () => set((state) => ({ ...state, isOpen: false })),
            toggleCart: () => set((state) => ({ ...state, isOpen: !state.isOpen })),
        }),
        {
            name: 'cart-storage',
            storage: createJSONStorage(() => localStorage),
            skipHydration: false,
        }
    )
)
