"use client"

import { Checkbox } from "@/components/ui/checkbox"

interface FilterItem {
    id: number | string;
    name: string;
    slug: string;
    count?: number;
}

interface FilterCheckboxGroupProps {
    title: string;
    items: FilterItem[];
    selectedValue: string | number | null;
    onSelect: (value: string | number | null, checked: boolean) => void;
    idPrefix: string;
    showCount?: boolean;
    scrollable?: boolean;
    valueField?: 'id' | 'slug';
}

const FilterCheckboxGroup = ({
    title,
    items,
    selectedValue,
    onSelect,
    idPrefix,
    showCount = true,
    scrollable = false,
    valueField = 'slug',
}: FilterCheckboxGroupProps) => {
    return (
        <div className="mb-8">
            <h3 className="text-base font-medium text-slate-900 mb-3">{title}</h3>
            <div className={`space-y-3 ${scrollable ? 'max-h-60 overflow-y-auto pr-2' : ''}`}>
                {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between group cursor-pointer">
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id={`${idPrefix}-${item.id}`}
                                checked={selectedValue === item.slug || selectedValue === item.id}
                                onChange={(e) => onSelect(
                                    e.target.checked ? (valueField === 'id' ? item.id : item.slug) : null,
                                    e.target.checked
                                )}
                            />
                            <label
                                htmlFor={`${idPrefix}-${item.id}`}
                                className="text-sm font-satoshi text-slate-600 group-hover:text-[#3b4b8c] transition-colors"
                            >
                                {item.name}
                            </label>
                        </div>
                        {showCount && item.count !== undefined && (
                            <span className="text-xs text-slate-400 font-medium">({item.count})</span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default FilterCheckboxGroup
