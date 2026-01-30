"use client"

import React from 'react'
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const Pagination = () => {
    return (
        <div className="flex justify-center items-center gap-2 mt-12 mb-8">
            {/* Previous - Hidden in design but good for accessibility or if explicitly needed later, design shows just numbers and Next */}

            <Button
                variant="outline"
                className="w-10 h-10 p-0 text-slate-600 rounded-md border-slate-200 hidden" // Hidden per design check, but structure kept
            >
                <ChevronLeft className="h-4 w-4" />
            </Button>

            <Button
                className="w-10 h-10 p-0 bg-[#3b4b8c] text-white hover:bg-[#2d3a6e] rounded-md font-medium text-sm"
            >
                1
            </Button>

            <Button
                variant="ghost"
                className="w-10 h-10 p-0 text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-md font-medium text-sm border border-slate-200"
            >
                2
            </Button>

            <Button
                variant="ghost"
                className="h-10 px-4 text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-md font-medium text-sm border border-slate-200 flex items-center gap-1"
            >
                Next <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
    )
}

export default Pagination
