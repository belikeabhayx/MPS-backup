"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import { fetchBrands, fetchSubCategoriesAction } from "@/lib/actions";
import { translateCategoryHref } from "@/lib/i18n-utils";
import type { Brand } from "@/lib/api/types";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";

interface Dictionary {
  partsFinder?: {
    findPartsQuickly?: string;
    partsFinder?: string;
    findTheRightPart?: string;
    brand?: string;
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

const getCachedBrands = async () => {
  if (brandsCache) return brandsCache;
  if (brandsFetchPromise) return brandsFetchPromise;

  brandsFetchPromise = fetchBrands();
  brandsCache = await brandsFetchPromise;
  return brandsCache;
};

export default function PartsFinder({ dict }: { dict?: Dictionary }) {
  const router = useRouter();
  const params = useParams();
  const lang = (params?.locale as string) || 'en';
  const [selectedBrandId, setSelectedBrandId] = useState<string>("");
  const [selectedModelId, setSelectedModelId] = useState<string>("");
  const [selectedGroupId, setSelectedGroupId] = useState<string>("");
  const [partNo, setPartNo] = useState<string>("");
  const [brands, setBrands] = useState<Brand[]>([]);
  const [models, setModels] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);
  const [isLoadingBrands, setIsLoadingBrands] = useState(false);
  const [isLoadingModels, setIsLoadingModels] = useState(false);
  const [isLoadingGroups, setIsLoadingGroups] = useState(false);

  const t = dict?.partsFinder;

  // Defer brands loading until after initial render
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoadingBrands(true);
      getCachedBrands()
        .then(setBrands)
        .finally(() => setIsLoadingBrands(false));
    }, 100); // Small delay to not block initial render

    return () => clearTimeout(timer);
  }, []);

  // Load models when brand changes
  useEffect(() => {
    if (!selectedBrandId) {
      setModels([]);
      return;
    }
    setIsLoadingModels(true);
    fetchSubCategoriesAction(Number(selectedBrandId))
      .then(setModels)
      .finally(() => setIsLoadingModels(false));
  }, [selectedBrandId]);

  // Load groups when model changes
  useEffect(() => {
    if (!selectedModelId) {
      setGroups([]);
      return;
    }
    setIsLoadingGroups(true);
    fetchSubCategoriesAction(Number(selectedModelId))
      .then(setGroups)
      .finally(() => setIsLoadingGroups(false));
  }, [selectedModelId]);

  const handleBrandChange = (value: string) => {
    setSelectedBrandId(value);
    setSelectedModelId("");
    setSelectedGroupId("");
  };

  const handleModelChange = (value: string) => {
    setSelectedModelId(value);
    setSelectedGroupId("");
  };

  const handleSearch = () => {
    // If part number is provided, prioritize site search
    if (partNo.trim()) {
      router.push(`/catalogsearch/result?q=${encodeURIComponent(partNo.trim())}`);
      return;
    }

    // Otherwise, redirect to the most specific category
    let slug = "";
    if (selectedGroupId) {
      slug = groups?.find((g: any) => g.id.toString() === selectedGroupId)?.slug || "";
    } else if (selectedModelId) {
      slug = models?.find((m: any) => m.id.toString() === selectedModelId)?.slug || "";
    } else if (selectedBrandId) {
      slug = brands?.find((b: Brand) => b.id.toString() === selectedBrandId)?.slug || "";
    }

    if (slug) {
      router.push(translateCategoryHref(`/product-category/${slug}`, lang));
    }
  };

  return (
    <div className="bg-[linear-gradient(130.61deg,#263586_11.08%,#E5E9FF_106.5%)] rounded-2xl p-5 w-full h-auto">
      <p className="text-xs text-white/80 uppercase tracking-wide mb-1">
        {t?.findPartsQuickly || "Find parts quickly"}
      </p>
      <h2 className="text-2xl text-white font-semibold mb-2">{t?.partsFinder || "Parts Finder"}</h2>

      <p className="text-xs text-white uppercase tracking-wide mb-2 font-medium mt-10">
        {t?.findTheRightPart || "Find the right part"}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2 w-full">
        <Select
          onValueChange={handleBrandChange}
          value={selectedBrandId}
          disabled={isLoadingBrands}
        >
          <SelectTrigger aria-label={t?.brand || "Brand"} className=" bg-[#1E3A8A4D] backdrop-blur-sm border border-[#93C5FD] data-placeholder:text-[#DBEAFE] rounded-lg h-[42px] w-full hover:bg-white/15 transition text-white">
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

        <Select
          onValueChange={handleModelChange}
          value={selectedModelId}
          disabled={!selectedBrandId || isLoadingModels}
        >
          <SelectTrigger aria-label={t?.engineModel || "Engine / model"} className=" bg-[#1E3A8A4D] backdrop-blur-sm border border-[#93C5FD] data-placeholder:text-[#DBEAFE] rounded-lg h-[42px] w-full hover:bg-white/15 transition text-white">
            <SelectValue
              placeholder={isLoadingModels ? (t?.loading || "Loading...") : (t?.engineModel || "Engine / model")}
            />
          </SelectTrigger>
          <SelectContent>
            {models?.map((model: any) => (
              <SelectItem key={model.id} value={model.id.toString()} aria-label={model.name}>
                {model.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          onValueChange={setSelectedGroupId}
          value={selectedGroupId}
          disabled={!selectedModelId || isLoadingGroups}
        >
          <SelectTrigger aria-label={t?.partGroup || "Part group"} className=" bg-[#1E3A8A4D] backdrop-blur-sm border border-[#93C5FD] data-placeholder:text-[#DBEAFE] rounded-lg h-[42px] w-full hover:bg-white/15 transition text-white">
            <SelectValue
              placeholder={isLoadingGroups ? (t?.loading || "Loading...") : (t?.partGroup || "Part group")}
            />
          </SelectTrigger>
          <SelectContent>
            {groups?.map((group: any) => (
              <SelectItem key={group.id} value={group.id.toString()} aria-label={group.name}>
                {group.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Input
          placeholder={t?.partNo || "Part no. (optional)"}
          value={partNo}
          aria-label={t?.partNo || "Part no. (optional)"}
          onChange={(e) => setPartNo(e.target.value)}
          className=" bg-[#1E3A8A4D] backdrop-blur-sm border border-[#93C5FD] text-white placeholder:text-white/60 rounded-lg h-[42px] w-full text-sm"
        />
      </div>

      <Button
        onClick={handleSearch}
        aria-label={t?.searchParts || "Search Parts"}
        title={t?.searchParts || "Search Parts"}
        role="button"
        className="mt-2 w-full bg-[#FF9900] hover:bg-[#e68a00] text-black font-bold rounded-lg h-[50px] uppercase tracking-wide transition"
      >
        {t?.searchParts || "Search Parts"}
      </Button>

      <p className="text-xs text-black mt-2 text-center">
        {t?.unsure || "Unsure? Send us a photo of your engine"} <br className="block md:hidden" />{" "}
        {t?.unsure ? "" : "plate – we will help you."}
      </p>
    </div>
  );
}
