'use client';

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";

interface Dictionary {
    account?: {
        profile?: {
            editProfile?: string;
        };
    };
}

interface ProfileCardProps {
    firstName?: string;
    lastName?: string;
    email?: string;
    avatarUrl?: string;
}

const ProfileCard = ({ firstName, lastName, email, avatarUrl }: ProfileCardProps) => {
    const displayName = [firstName, lastName].filter(Boolean).join(" ") || "Customer";
    const params = useParams();
    const lang = (params?.locale as string) || 'en';
    const [dict, setDict] = useState<Dictionary>({});

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    const t = dict?.account?.profile;

    return (
        <div className="bg-white rounded-[8px] shadow-sm border border-border p-6 flex flex-col items-center text-center h-full">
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
            <Link href="/my-account/edit-account" className="text-[#263586] font-medium hover:underline">
                {t?.editProfile || "Edit Profile"}
            </Link>
        </div>
    );
};

export default ProfileCard;
