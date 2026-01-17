import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Updates() {
    return (
        <div className="w-[954px] h-[249px] flex justify-center bg-white mx-auto mt-20 mb-36">
            <div className="bg-[#F8F9FF] border border-blue-50/50 w-full h-full rounded-[32px] px-8 text-center flex flex-col items-center justify-center">
                <h2 className="text-[32px] font-serif font-medium text-gray-950 mb-2 tracking-tight">Stay informed</h2>
                <p className="text-[#64748B] mb-6 max-w-lg text-base font-normal leading-relaxed font-satoshi">
                    Receive sharp offers, new product updates and helpful technical tips.
                </p>
                <div className="bg-white rounded-full p-1 flex items-center w-full max-w-[420px] shadow-sm border border-gray-100 font-satoshi">
                    <Input
                        type="email"
                        placeholder="Enter e-mail"
                        className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none bg-transparent text-gray-700 placeholder:text-gray-400 h-10 text-sm px-6 min-w-0"
                    />
                    <Button className="rounded-full bg-[#313C87] hover:bg-[#253070] text-white px-6 h-10 text-sm font-normal min-w-fit shadow-md transition-all">
                        Get updates
                    </Button>
                </div>
            </div>
        </div>
    );
}
