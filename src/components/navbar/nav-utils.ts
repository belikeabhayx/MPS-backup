import { Category } from "@/lib/api/types";
import { MenuItem } from "./client-nav-menu";
import { fetchCategories } from "@/lib/api/categories";

export async function getDynamicNavMenu(lang: string = 'en', dict?: any): Promise<MenuItem[]> {
    const categories = await fetchCategories(lang);

    // Group categories by parent id
    const categoryMap = new Map<number, Category[]>();

    for (const cat of categories) {
        if (!categoryMap.has(cat.parent)) {
            categoryMap.set(cat.parent, []);
        }
        categoryMap.get(cat.parent)!.push(cat);
    }

    // Recursive function to build tree
    function buildTree(parentId: number): MenuItem[] | undefined {
        const children = categoryMap.get(parentId);
        if (!children || children.length === 0) return undefined;

        // Sort children alphabetically by name for consistent UI
        children.sort((a, b) => a.name.localeCompare(b.name));

        return children.map(cat => {
            const item: MenuItem = {
                name: cat.name,
                key: cat.slug,
                href: `/${lang}/product-category/${cat.slug}`,
            };

            const subItems = buildTree(cat.id);
            if (subItems) {
                item.items = subItems;
            }

            return item;
        });
    }

    // Build the dynamic part of the menu starting from root categories (parent = 0)
    const categoryTree = buildTree(0) || [];

    return categoryTree;
}
