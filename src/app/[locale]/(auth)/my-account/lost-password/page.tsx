"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { lostPassword } from "@/lib/auth-client";
import { Loader2, ArrowLeft, CheckCircle2 } from "lucide-react";

interface Dictionary {
    lostPassword?: {
        title?: string;
        description?: string;
        userLogin?: string;
        resetButton?: string;
        backToLogin?: string;
        successMessage?: string;
        errorMessage?: string;
    };
}

export default function LostPasswordPage() {
    const params = useParams();
    const lang = (params?.locale as string) || 'en';
    const [dict, setDict] = useState<Dictionary>({});

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    const t = dict?.lostPassword;
    const [userLogin, setUserLogin] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);

        const result = await lostPassword(userLogin);

        if (!result.success) {
            setError(result.message || t?.errorMessage || "Could not send password reset email. Please try again.");
            setLoading(false);
            return;
        }

        setSuccess(true);
        setLoading(false);
    }

    return (
        <div className="grid min-h-screen w-full lg:grid-cols-2">
            {/* Left Column - Form */}
            <div className="flex flex-col justify-center px-8 py-12 md:px-16 lg:px-24 xl:px-32 bg-background">
                <div className="mx-auto w-full max-w-md space-y-8">
                    {/* Logo */}
                    <div className="flex justify-center mb-8">
                        <Link href={`/${lang}`}>
                            <Image
                                src="/logo.png"
                                alt="MPS MarinePartSystem"
                                width={200}
                                height={60}
                                className="h-16 w-auto object-contain"
                                priority
                            />
                        </Link>
                    </div>

                    {!success ? (
                        <>
                            {/* Intro Text */}
                            <div className="text-center space-y-2">
                                <h1 className="text-2xl font-bold tracking-tight text-[#2a3b8f]">
                                    {t?.title || "Lost Password"}
                                </h1>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {t?.description || "Lost your password? Please enter your username or email address. You will receive a link to create a new password via email."}
                                </p>
                            </div>

                            {/* Error Message */}
                            {error && (
                                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                                    {error}
                                </div>
                            )}

                            {/* Form */}
                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Input
                                            id="userLogin"
                                            placeholder={t?.userLogin || "Username or email"}
                                            type="text"
                                            autoCapitalize="none"
                                            autoComplete="email"
                                            autoCorrect="off"
                                            className="bg-muted/30 border-none h-12"
                                            value={userLogin}
                                            onChange={(e) => setUserLogin(e.target.value)}
                                            disabled={loading}
                                            required
                                        />
                                    </div>
                                </div>

                                <Button
                                    className="w-full h-12 text-base bg-[#2a3b8f] hover:bg-[#2a3b8f]/90"
                                    type="submit"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            {t?.resetButton || "Reset Password"}
                                        </>
                                    ) : (
                                        t?.resetButton || "Reset Password"
                                    )}
                                </Button>

                                <div className="flex justify-center mt-4">
                                    <Link
                                        href={`/${lang}/login`}
                                        className="text-sm font-medium text-primary hover:underline flex items-center gap-2"
                                    >
                                        <ArrowLeft className="h-4 w-4" />
                                        {t?.backToLogin || "Back to Login"}
                                    </Link>
                                </div>
                            </form>
                        </>
                    ) : (
                        <div className="text-center space-y-6 py-8">
                            <div className="flex justify-center">
                                <CheckCircle2 className="h-16 w-16 text-green-500" />
                            </div>
                            <div className="space-y-2">
                                <h1 className="text-2xl font-bold tracking-tight text-[#2a3b8f]">
                                    Check your email
                                </h1>
                                <p className="text-muted-foreground text-sm leading-relaxed">
                                    {t?.successMessage || "Password reset email has been sent."}
                                </p>
                            </div>
                            <Button
                                className="w-full h-12 text-base bg-[#2a3b8f] hover:bg-[#2a3b8f]/90"
                                asChild
                            >
                                <Link href={`/${lang}/login`}>
                                    {t?.backToLogin || "Back to Login"}
                                </Link>
                            </Button>
                        </div>
                    )}
                </div>
            </div>

            {/* Right Column - Image */}
            <div className="hidden lg:block relative h-full bg-muted">
                <Image
                    src="/login/login.avif"
                    alt="Warehouse"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                />
            </div>
        </div>
    );
}
