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
    <div className="bg-indigo-600/80 backdrop-blur rounded-xl p-6 mt-6">
      <p className="text-xs text-white/70 uppercase mb-1">Find parts quickly</p>
      <h3 className="text-white font-semibold mb-4">Parts Finder</h3>

      <div className="grid md:grid-cols-2 gap-3">
        {["Brand", "Engine / model", "Part group", "Part no. (optional)"].map(
          (label) => (
            <Select key={label}>
              <SelectTrigger className="w-full rounded-lg bg-white/10 text-white px-4 py-2 outline-none focus:ring-2 focus:ring-white/40 border-0 h-auto">
                <SelectValue placeholder={label} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="example">Example Option</SelectItem>
              </SelectContent>
            </Select>
          )
        )}
      </div>

      <Button className="mt-4 w-full bg-orange-400 hover:bg-orange-500 transition text-black font-semibold py-3 rounded-lg">
        SEARCH PARTS
      </Button>

      <p className="text-xs text-white/70 mt-2 text-center">
        Unsure? Send us a photo of your engine plate – we will help you.
      </p>
    </div>
  );
}
