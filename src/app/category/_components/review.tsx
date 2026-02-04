import React from 'react';
import { Star } from 'lucide-react';

const Review = () => {
    return (
        <div className="w-full bg-white py-12 hidden md:block">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex flex-row gap-8 md:gap-16 items-center justify-between">

                    {/* Left Column: Rating Summary */}
                    <div className="w-auto flex flex-col items-start shrink-0">
                        <div className="text-6xl md:text-7xl font-medium tracking-tight text-black mb-2 font-satoshi">
                            4.5/5
                        </div>
                        <div className="flex gap-1 mb-3">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    className="w-6 h-6 fill-[#E7A542] text-[#E7A542]"
                                />
                            ))}
                        </div>
                        <div className="text-lg text-gray-800 font-satoshi tracking-tight">
                            Out of 1,000+ reviews
                        </div>
                    </div>

                    {/* Right Column: Review Text */}
                    <div className="flex-1 text-[#00000099] text-base font-satoshi font-medium max-w-[892px]">
                        <p className="mb-6">
                            Lorem ipsum dolor sit amet consectetur. Scelerisque ultricies sit mattis augue velit enim mauris cras.
                            Ut augue magna egestas metus malesuada mauris tellus. Vitae nec dui non mollis quisque egestas massa lorem.
                            Rhoncus nunc vel pretium mattis. Lacus diam dui pellentesque scelerisque gravida leo massa enim orci.
                            Feugiat non sit viverra vestibulum pellentesque lacus. Velit id nibh aliquam malesuada enim s
                        </p>
                        <p className="mb-6">
                            ed semper. Pellentesque eu orci elit rhoncus. Quis sed tempor lectus amet duis purus vestibulum morbi facilisi.
                            Placerat augue et vestibulum at ullamcorper. Id nulla consectetur malesuada id in tristique enim a.
                            A nec lacus ultricies consectetur diam amet lacus elementum imperdiet. Quis tincidunt aliquet nunc sit enim ut.
                            Fusce cursus quam turpis nibh aliquam. Enim ut vitae duis nisi sed in ultricies in.
                        </p>
                        <p className="mb-6">
                            Enim purus tempus curabitur suspendisse fringilla vel. Faucibus sit arcu eu bibendum at non ridiculus mauris nulla.
                            Quam commodo urna vitae et quis. Duis tellus lo
                        </p>
                        <p className="mb-6">
                            bortis vestibulum quis odio tortor. Vestibulum massa venenatis nisi pul
                            vinar nisl tellus malesuada lorem. Convallis senectus commodo posuere vitae egestas dignissim in massa. Egestas ipsum
                            accumsan quam tempor velit quis aenean bla
                            ndit sit.
                        </p>
                        <p>
                            Vitae tincidunt est id fringilla suspendisse amet. Amet sagittis quis magna quam neque arcu congue cursus aenean. Senectus sit
                            ut sagittis et sed aliquam elementum.Lorem ipsum dolor sit amet consectetur. Scelerisque ultricies sit mattis augue velit enim
                            mauris cras. Ut augue magna egestas metus malesuada mauris tellus. Vitae nec dui non mollis quisque egestas massa lorem.
                            Rhoncus nunc vel pretium mattis. Lacus diam dui pellentesque scelerisque gravida leo massa enim orci. Feugiat non sit viverra
                            vestibulum pellentesque lacus.
                            Velit id nibh aliquam malesuada
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Review;