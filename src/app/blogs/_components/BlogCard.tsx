import React from 'react';
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

interface BlogPost {
    id: number;
    title: string;
    description: string;
    image: string;
    author: {
        name: string;
        avatar: string;
    };
    date: string;
    slug?: string;
}

interface BlogCardProps {
    post: BlogPost;
}

const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
    // Generate a slug from the title if not provided
    // In a real app, the slug should be part of the post data
    const slug = post.slug || post.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    return (
        <Link href={`/blogs/${slug}`} className="block h-full">
            <Card className="border-none shadow-none bg-transparent w-full h-full group">
                {/* Image Container */}
                <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden mb-4 bg-gray-100">
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2">
                    <h3 className="text-2xl font-satoshi font-medium leading-tight text-gray-900 group-hover:text-[#2e3b84] transition-colors">
                        {post.title}
                    </h3>

                    <p className="text-lg font-satoshi font-medium text-gray-500 line-clamp-2">
                        {post.description}
                    </p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2">
                        <div className="relative w-6 h-6 rounded-full overflow-hidden">
                            <Image
                                src={post.author.avatar}
                                alt={post.author.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span className="text-lg font-satoshi">{post.author.name}</span>
                    </div>
                    <span className="text-lg font-satoshi text-[#00000099]">{post.date}</span>
                </div>
            </Card>
        </Link>
    );
};

export default BlogCard;
