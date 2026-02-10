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
}

interface CartStore {
    items: CartItem[]
    isOpen: boolean
    addToCart: (product: Omit<CartItem, 'quantity'>) => void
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
            addToCart: (product) => {
                set((state) => {
                    const existingItem = state.items.find((item) => item.id === product.id)
                    let newItems;
                    if (existingItem) {
                        // Check stock limit
                        if (existingItem.stockQuantity !== null && existingItem.quantity >= existingItem.stockQuantity) {
                            // Optionally return early or show error (UI should handle this ideally)
                            return { items: state.items, isOpen: true };
                        }

                        newItems = state.items.map((item) =>
                            item.id === product.id
                                ? { ...item, quantity: item.quantity + 1 }
                                : item
                        );
                    } else {
                        newItems = [...state.items, { ...product, quantity: 1 }];
                    }
                    return { items: newItems, isOpen: true };
                })
            },
            removeFromCart: (productId) => {
                set((state) => ({
                    items: state.items.filter((item) => item.id !== productId),
                }))
            },
            updateQuantity: (productId, quantity) => {
                if (quantity < 1) return
                set((state) => ({
                    items: state.items.map((item) => {
                        if (item.id === productId) {
                            if (item.stockQuantity !== null && quantity > item.stockQuantity) {
                                return item;
                            }
                            return { ...item, quantity };
                        }
                        return item;
                    }),
                }))
            },
            clearCart: () => {
                set({ items: [] })
            },
            count: () => {
                return get().items.reduce((acc, item) => acc + item.quantity, 0)
            },
            openCart: () => set({ isOpen: true }),
            closeCart: () => set({ isOpen: false }),
            toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
        }),
        {
            name: 'cart-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
)

if (typeof window !== 'undefined') {
    window.addEventListener('storage', (e) => {
        if (e.key === 'cart-storage') {
            useCartStore.persist.rehydrate()
        }
    })
}
