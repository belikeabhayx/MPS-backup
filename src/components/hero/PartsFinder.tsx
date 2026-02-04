import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";

export default function PartsFinder() {
  return (
    <div className="bg-[linear-gradient(130.61deg,#263586_11.08%,#E5E9FF_106.5%)] rounded-2xl p-5 w-full h-auto">
      <p className="text-xs text-white/80 uppercase tracking-wide mb-1">
        Find parts quickly
      </p>
      <h2 className="text-2xl text-white font-semibold mb-2">Parts Finder</h2>

      <p className="text-xs text-white uppercase tracking-wide mb-2 font-medium mt-10">
        Find the right part
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2 w-full">
        <Select>
          <SelectTrigger className=" bg-[#1E3A8A4D] backdrop-blur-sm border border-[#93C5FD] data-[placeholder]:text-[#DBEAFE] rounded-lg h-[42px] w-full hover:bg-white/15 transition">
            <SelectValue placeholder="Brand" className="text-white" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="example">Example Brand</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className=" bg-[#1E3A8A4D] backdrop-blur-sm border border-[#93C5FD] data-[placeholder]:text-[#DBEAFE] rounded-lg h-[42px] w-full hover:bg-white/15 transition">
            <SelectValue placeholder="Engine / model" className="text-white" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="example">Example Model</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className=" bg-[#1E3A8A4D] backdrop-blur-sm border border-[#93C5FD] data-[placeholder]:text-[#DBEAFE] rounded-lg h-[42px] w-full hover:bg-white/15 transition">
            <SelectValue placeholder="Part group" className="text-white" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="example">Example Group</SelectItem>
          </SelectContent>
        </Select>

        <Input
          placeholder="Part no. (optional)"
          className=" bg-[#1E3A8A4D] backdrop-blur-sm border border-[#93C5FD] text-white placeholder:text-white/60 rounded-lg h-[42px] w-full text-sm"
        />
      </div>

      <Button className="mt-2 w-full bg-[#FF9900] hover:bg-[#e68a00] text-black font-bold rounded-lg h-[50px] uppercase tracking-wide transition">
        Search Parts
      </Button>

      <p className="text-xs text-black mt-2 text-center">
        Unsure? Send us a photo of your engine <br className="block md:hidden"/> plate – we will help you.
      </p>
    </div>
  );
}