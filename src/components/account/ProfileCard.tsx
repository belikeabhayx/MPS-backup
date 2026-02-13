import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface ProfileCardProps {
    firstName?: string;
    lastName?: string;
    email?: string;
    avatarUrl?: string;
}

const ProfileCard = ({ firstName, lastName, email, avatarUrl }: ProfileCardProps) => {
    const displayName = [firstName, lastName].filter(Boolean).join(" ") || "Customer";

    return (
        <div className="bg-white rounded-lg shadow-sm border border-border p-6 flex flex-col items-center text-center h-full">
            <div className="relative w-24 h-24 mb-4">
                <Image
                    src={avatarUrl || "/avatar-placeholder.jpg"}
                    alt="User Avatar"
                    fill
                    className="rounded-full object-cover"
                />
            </div>
            <h3 className="text-xl font-bold text-foreground">{displayName}</h3>
            <p className="text-muted-foreground text-sm mb-4">{email}</p>
            <Link href="/my-account/edit-account" className="text-primary font-medium hover:underline">
                Edit Profile
            </Link>
        </div>
    );
};

export default ProfileCard;
