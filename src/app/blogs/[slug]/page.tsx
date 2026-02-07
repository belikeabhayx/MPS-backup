import React from 'react';
import { Facebook, Linkedin, X } from 'lucide-react';
import Link from 'next/link';
import Footer from '@/components/footer/homeFooter';
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";

const BlogPage = ({ params }: { params: { slug: string } }) => {
    return (
        <>
        <div className="hidden md:block">
        <UpperStrip />
      </div>
      <Navbar />
      <div className="hidden md:block">
        <NavMenu />
      </div>
        <div className="bg-white min-h-screen  font-sans mt-20 mb-56">
            {/* Hero Image */}
            <div className="w-[1280px] h-[400px] mx-auto md:h-[523px] rounded-[24px] relative mb-12">
                {/* Placeholder for the hero image shown in design - relying on a standard div for now as no image asset was provided */}
                <div className="w-full h-full bg-[#D8CFC4] rounded-[24px]">
                    {/* In a real app, use next/image here */}
                    {/* <Image src="/path/to/image.jpg" alt="Thermal battery" fill className="object-cover" /> */}
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-12 pb-20">
                {/* Sidebar Navigation */}
                <aside className="hidden md:block">
                    <div className="sticky top-8 border border-[#26358626]">
                        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6">Navigate</h3>
                        <nav className="space-y-4">
                            <Link href="#socket-group" className="block text-[#3B46A6] font-medium hover:underline">
                                What is socket group?
                            </Link>
                            <Link href="#types-of-groups" className="block text-[#3B46A6] font-medium hover:underline">
                                The types of groups
                            </Link>
                            <Link href="#max-outlets" className="block text-[#3B46A6] font-medium hover:underline">
                                The maximum number of outlets on a group
                            </Link>
                            <Link href="#wcd-on-group" className="block text-[#3B46A6] font-medium hover:underline">
                                How many WCD on 1 group?
                            </Link>
                        </nav>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="prose prose-lg max-w-none text-gray-700">
                    <h1 className="text-4xl md:text-5xl font-serif text-black mb-6 leading-tight">
                        Thermal batter: What is it and how does it work?
                    </h1>

                    <p className="text-lg leading-relaxed mb-8">
                        How many sockets on 1 group you can safely connect is a question that concerns many do-it-yourselfers and homeowners.
                        The Dutch standard allows a maximum of 8 sockets per circuit, with a multiple socket counting as one to prevent overloading.
                        In addition, the total power of all connected devices to a standard 16A group should not exceed approximately 3680 watts.
                        This balance between the number of connection points and total power determines the safety of your electrical installation.
                    </p>

                    <div id="socket-group" className="mb-10 scroll-mt-24">
                        <h2 className="text-xl font-medium text-gray-900 mb-2">What is a socket group?</h2>
                        <p className="mb-4">
                            A socket group is an electrical circuit that supplies power to several sockets from your <span className="underline decoration-gray-300">fuse box</span>. Each group has its
                            own <span className="underline decoration-gray-300">fuse</span> that protects against overload and short circuits. This fuse automatically trips when the current becomes too high,
                            preventing fire or damage to appliances. In modern homes, you will usually find several groups serving different parts of the
                            house. For example, the kitchen often has separate groups for heavy equipment, while bedrooms and living room share their
                            own groups.
                        </p>
                    </div>

                    <div id="types-of-groups" className="mb-10 scroll-mt-24">
                        <h2 className="text-xl font-medium text-gray-900 mb-2">The types of groups</h2>
                        <p className="mb-4">
                            There are mainly two types of groups in Dutch households: light and heavy groups. Light groups of 16 amps deliver a
                            maximum of 3680 watts and are suitable for normal household appliances with standard <span className="underline decoration-gray-300">plugs and sockets</span>. Heavy groups of
                            20 amps or more provide higher power for appliances such as hobs, ovens or charging stations for electric cars. The
                            difference is not only in the fuse, but also in the thickness of the <span className="underline decoration-gray-300">installation wire</span>: 2.5 mm² for light groups and at least 4 mm²
                            for heavy groups. This thicker wiring prevents overheating at high currents.
                        </p>
                    </div>

                    <div id="max-outlets" className="mb-10 scroll-mt-24">
                        <h2 className="text-xl font-medium text-gray-900 mb-2">The maximum number of outlets on a group</h2>
                        <p className="mb-4">
                            You may connect a maximum of 8 wall sockets to one circuit according to the Dutch standard. A double or multiple socket
                            counts as only one connection point, which offers room for flexible layout. When choosing <span className="underline decoration-gray-300">switchgear</span> for separate sockets,
                            switches and dimmers, you should consider the total load. For temporary expansion of connection points, <span className="underline decoration-gray-300">table sockets</span> and
                            power strips are practical solutions. Make sure that the total power of all connected devices remains within the capacity of the
                            group.
                        </p>
                    </div>

                    <div id="wcd-on-group" className="mb-12 scroll-mt-24">
                        <h2 className="text-xl font-medium text-gray-900 mb-2">How many WCD on 1 group?</h2>
                        <p className="mb-4">
                            There is no fixed maximum number of wall sockets per group, but the number depends on the total power consumption of the
                            devices on that group. A standard light group can deliver 3680 watts, which is the upper limit for the combined power of all
                            connected equipment. The Dutch NEN 1010 standard prescribes that you may not overload the total power on the group, as
                            this can lead to a short circuit or fire. In practice, this means that you have to adjust the number of WCDs to the expected use.
                            A bedroom with only lighting and a clock radio can easily have multiple sockets, while a workspace with computers and
                            printers is more likely to reach the power limit.
                        </p>
                    </div>


                    {/* Share Section */}
                    <div className="flex items-center gap-4 mt-16 pt-8 border-t border-gray-200">
                        <span className="font-bold text-gray-900">Share:</span>
                        <div className="flex gap-4">
                            <button aria-label="Share on Facebook" className="p-1 rounded-full hover:bg-gray-100 transition-colors">
                                <Facebook className="w-5 h-5 text-black" fill="currentColor" />
                            </button>
                            <button aria-label="Share on LinkedIn" className="p-1 rounded-full hover:bg-gray-100 transition-colors">
                                <Linkedin className="w-5 h-5 text-black" fill="currentColor" />
                            </button>
                            <button aria-label="Share on X" className="p-1 rounded-full hover:bg-gray-100 transition-colors">
                                <X className="w-5 h-5 text-black" />
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
        <Footer/>
        </>
    );
};

export default BlogPage;
