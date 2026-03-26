"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { fetchBrandsAction, fetchCategoriesByBrandAction, fetchModelsByBrandAndCategoryAction } from "@/lib/actions";
import { translateCategoryHref } from "@/lib/i18n-utils";
import type { Brand, Category } from "@/lib/api/types";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";
import { Loader2 } from "lucide-react";

interface Dictionary {
  partsFinder?: {
    findPartsQuickly?: string;
    partsFinder?: string;
    findTheRightPart?: string;
    brand?: string;
    category?: string;
    engineModel?: string;
    partGroup?: string;
    partNo?: string;
    searchParts?: string;
    loading?: string;
    unsure?: string;
  };
}

// Simple cache for brands to avoid repeated fetches
let brandsCache: Brand[] | null = null;
let brandsFetchPromise: Promise<Brand[]> | null = null;

const getCachedBrands = async (lang?: string): Promise<Brand[]> => {
  if (brandsCache) return brandsCache;
  if (brandsFetchPromise) return brandsFetchPromise;

  brandsFetchPromise = fetchBrandsAction(lang);
  brandsCache = await brandsFetchPromise;
  return brandsCache ?? [];
};

export default function PartsFinder({ dict }: { dict?: Dictionary }) {
  const router = useRouter();
  const params = useParams();
  const lang = (params?.locale as string) || 'en';
  const [selectedBrandId, setSelectedBrandId] = useState<string>("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
  const [selectedModelId, setSelectedModelId] = useState<string>("");
  const [partNo, setPartNo] = useState<string>("");
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [models, setModels] = useState<Category[]>([]);
  const [isLoadingBrands, setIsLoadingBrands] = useState(false);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);
  const [isLoadingModels, setIsLoadingModels] = useState(false);
  const [isSearchClicked, setIsSearchClicked] = useState(false);

  const t = dict?.partsFinder;

  // Defer brands loading until after initial render
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoadingBrands(true);
      getCachedBrands(lang)
        .then(setBrands)
        .finally(() => setIsLoadingBrands(false));
    }, 100); // Small delay to not block initial render

    return () => clearTimeout(timer);
  }, [lang]);

  // Load categories when brand changes
  useEffect(() => {
    if (!selectedBrandId) {
      setCategories([]);
      return;
    }
    setIsLoadingCategories(true);
    fetchCategoriesByBrandAction(Number(selectedBrandId), lang)
      .then(setCategories)
      .finally(() => setIsLoadingCategories(false));
  }, [selectedBrandId, lang]);

  // Load models when category changes
  useEffect(() => {
    if (!selectedBrandId || !selectedCategoryId) {
      setModels([]);
      return;
    }
    setIsLoadingModels(true);
    fetchModelsByBrandAndCategoryAction(Number(selectedBrandId), Number(selectedCategoryId), lang)
      .then((data) => {
        setModels(data);
      })
      .finally(() => setIsLoadingModels(false));
  }, [selectedBrandId, selectedCategoryId, lang]);

  const handleBrandChange = (value: string) => {
    setSelectedBrandId(value);
    setSelectedCategoryId("");
    setSelectedModelId("");
  };

  const handleCategoryChange = (value: string) => {
    setSelectedCategoryId(value);
    setSelectedModelId("");
  };

  const handleSearch = () => {
    // Disable button after first click
    if (isSearchClicked) return;
    setIsSearchClicked(true);

    // If part number is provided, prioritize site search
    if (partNo.trim()) {
      router.push(`/catalogsearch/result?q=${encodeURIComponent(partNo.trim())}`);
      return;
    }

    // Otherwise, redirect to the most specific category or model
    const searchParams = new URLSearchParams();
    if (selectedBrandId) {
      searchParams.set("brand", selectedBrandId);
    }

    // Case 1: Category is selected (with or without model)
    if (selectedCategoryId) {
      const category = categories?.find((c: Category) => c.id.toString() === selectedCategoryId);
      if (category) {
        if (selectedModelId) {
          const model = models?.find((m: Category) => m.id.toString() === selectedModelId);
          if (model) {
            searchParams.set("attr_pa_model", model.slug);
          }
        }
        const queryString = searchParams.toString();
        const baseHref = translateCategoryHref(`/product-category/${category.slug}`, lang);
        router.push(`${baseHref}${queryString ? (baseHref.includes('?') ? '&' : '?') + queryString : ''}`);
        return;
      }
    }

    // Case 2: Only Model is selected (no category)
    if (selectedModelId) {
      const model = models?.find((m: Category) => m.id.toString() === selectedModelId);
      if (model) {
        const queryString = searchParams.toString();
        const modelHref = lang === 'en' 
          ? `/model/${model.slug}${queryString ? `?${queryString}` : ''}` 
          : `/${lang}/model/${model.slug}${queryString ? `?${queryString}` : ''}`;
        router.push(modelHref);
        return;
      }
    }

    // Case 3: Only Brand is selected
    if (selectedBrandId) {
      const brand = brands?.find((b: Brand) => b.id.toString() === selectedBrandId);
      if (brand) {
        router.push(translateCategoryHref(`/product-category/${brand.slug}`, lang));
        return;
      }
    }
  };

  return (
    <div className="bg-[linear-gradient(130.61deg,#263586_11.08%,#E5E9FF_106.5%)] rounded-[8px] p-5 w-full h-auto">
      <p className="text-xs text-white/80 uppercase tracking-wide mb-1">
        {t?.findPartsQuickly || "Find parts quickly"}
      </p>
      <h2 className="text-2xl text-white font-semibold mb-2">{t?.partsFinder || "Parts Finder"}</h2>

      <p className="text-xs text-white uppercase tracking-wide mb-2 font-medium mt-10">
        {t?.findTheRightPart || "Find the right part"}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2 w-full">
        <div className="relative">
          <Select
            onValueChange={handleBrandChange}
            value={selectedBrandId}
            disabled={isLoadingBrands}
          >
            <SelectTrigger icon={<img src="/down.svg" alt="" className="size-3 pointer-events-none" />} aria-label={t?.brand || "Brand"} className="bg-[#1E3A8A4D] backdrop-blur-sm border border-[#93C5FD] rounded-lg w-full hover:bg-white/15 transition text-white px-3 py-2.5 text-sm [&>span]:text-white [&>span]:data-[placeholder=true]:text-white">
              <SelectValue placeholder={isLoadingBrands ? (t?.loading || "Loading...") : (t?.brand || "Brand")} />
            </SelectTrigger>
            <SelectContent>
              {brands?.map((brand: Brand) => (
                <SelectItem key={brand.id} value={brand.id.toString()} aria-label={brand.name}>
                  {brand.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {isLoadingBrands && <Loader2 className="absolute right-10 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-white pointer-events-none" />}
        </div>

        <div className="relative">
          <Select
            onValueChange={handleCategoryChange}
            value={selectedCategoryId}
            disabled={!selectedBrandId || isLoadingCategories}
          >
            <SelectTrigger icon={<img src="/down.svg" alt="" className="size-3 pointer-events-none" />} aria-label={t?.category || "Category"} className="bg-[#1E3A8A4D] backdrop-blur-sm border border-[#93C5FD] rounded-lg w-full hover:bg-white/15 transition text-white px-3 py-2.5 text-sm [&>span]:text-white [&>span]:data-[placeholder=true]:text-white">
              <SelectValue
                placeholder={isLoadingCategories ? (t?.loading || "Loading...") : (t?.category || "Category")}
              />
            </SelectTrigger>
            <SelectContent>
              {categories?.map((category: Category) => (
                <SelectItem key={category.id} value={category.id.toString()} aria-label={category.name}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {isLoadingCategories && <Loader2 className="absolute right-10 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-white pointer-events-none" />}
        </div>

        <div className="relative">
          <Select
            onValueChange={setSelectedModelId}
            value={selectedModelId}
            disabled={!selectedCategoryId || isLoadingModels || models.length === 0}
          >
            <SelectTrigger icon={<img src="/down.svg" alt="" className="size-3 pointer-events-none" />} aria-label={t?.engineModel || "Engine / model"} className="bg-[#1E3A8A4D] backdrop-blur-sm border border-[#93C5FD] rounded-lg w-full hover:bg-white/15 transition text-white px-3 py-2.5 text-sm [&>span]:text-white [&>span]:data-[placeholder=true]:text-white">
              <SelectValue
                placeholder={
                  isLoadingModels
                    ? (t?.loading || "Loading...")
                    : models.length === 0 && selectedCategoryId
                    ? "No models found"
                    : (t?.engineModel || "Engine / model")
                }
              />
            </SelectTrigger>
            <SelectContent>
              {models?.map((model: Category) => (
                <SelectItem key={model.id} value={model.id.toString()} aria-label={model.name}>
                  {model.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {isLoadingModels && <Loader2 className="absolute right-10 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-white pointer-events-none" />}
        </div>

        <Input
          placeholder={t?.partNo || "Part no. (optional)"}
          value={partNo}
          aria-label={t?.partNo || "Part no. (optional)"}
          onChange={(e) => setPartNo(e.target.value)}
          className="bg-[#1E3A8A4D] backdrop-blur-sm border border-[#93C5FD] rounded-lg w-full hover:bg-white/15 transition text-white placeholder:text-white px-3 py-2.5 text-sm"
        />
      </div>

      <Button
        onClick={handleSearch}
        aria-label={t?.searchParts || "Search Parts"}
        title={t?.searchParts || "Search Parts"}
        role="button"
        disabled={isSearchClicked}
        className="mt-2 w-full bg-[#FF9900] hover:bg-[#e68a00] text-black font-bold rounded-lg h-[50px] uppercase tracking-wide transition disabled:cursor-not-allowed"
      >
        {isSearchClicked ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="h-5 w-5 animate-spin" />
            {t?.loading || "Loading..."}
          </span>
        ) : (
          t?.searchParts || "Search Parts"
        )}
      </Button>

      <p className="text-xs text-black mt-2 text-center">
        {t?.unsure || "Unsure? Send us a photo of your engine"} <br className="block md:hidden" />{" "}
        {t?.unsure ? "" : "plate – we will help you."}
      </p>
    </div>
  );
}