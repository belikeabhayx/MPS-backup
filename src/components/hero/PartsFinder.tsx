import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export default function PartsFinder() {
  return (
    <div className="bg-[linear-gradient(130.61deg,#263586_11.08%,#E5E9FF_106.5%)] backdrop-blur rounded-lg p-6 mt-6 w-[721px] h-[316px]">
      <p className="text-xs text-white/70 uppercase mb-1">Find parts quickly</p>
      <h3 className="text-white font-semibold mb-4">Parts Finder</h3>

      <div className="text-white text-sm font-semibold mb-4 uppercase">Find the right part</div>

      <div className="grid md:grid-cols-2 gap-3">
        {["Brand", "Engine / model", "Part group", "Part no. (optional)"].map(
          (label) => (
            <Select key={label}>
              <SelectTrigger className="w-full rounded-lg bg-[#1E3A8A4D] text-[#DBEAFE] data-[placeholder]:text-[#DBEAFE] font-sans px-4 py-2 outline-none focus:ring-2 focus:ring-white/40 border border-[#93C5FD] h-auto">
                <SelectValue placeholder={label} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="example">Example Option</SelectItem>
              </SelectContent>
            </Select>
          )
        )}
      </div>

      <Button className="mt-4 w-full bg-[#FF9900] hover:bg-orange-500 transition text-black font-semibold py-3 rounded-lg">
        SEARCH PARTS
      </Button>

      <p className="text-xs text-black mt-2 text-center opacity-85">
        Unsure? Send us a photo of your engine plate – we will help you.
      </p>
    </div>
  );
}
