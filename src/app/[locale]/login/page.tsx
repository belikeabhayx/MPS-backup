"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { login } from "@/lib/auth-client";
import { Loader2, Eye, EyeOff } from "lucide-react";

interface Dictionary {
    auth?: {
        signIn?: string;
        signInDescription?: string;
        emailOrUsername?: string;
        password?: string;
        hidePassword?: string;
        showPassword?: string;
        forgotPassword?: string;
        signingIn?: string;
        login?: string;
        noAccount?: string;
        signupNow?: string;
    };
}

export default function LoginPage() {
    const params = useParams();
    const lang = (params?.locale as string) || 'en';
    const [dict, setDict] = useState<Dictionary>({});

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    const t = dict?.auth;
    const router = useRouter();
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl") || `/${lang}`;
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);

        const result = await login(username, password);

        if (!result.success) {
            setError(result.error);
            setLoading(false);
            return;
        }

        router.push(callbackUrl);
        router.refresh();
    }

    return (
        <div className="grid min-h-screen w-full lg:grid-cols-2">
            {/* Left Column - Login Form */}
            <div className="flex flex-col justify-center px-8 py-12 md:px-16 lg:px-24 xl:px-32 bg-background">
                <div className="mx-auto w-full max-w-md space-y-8">
                    {/* Logo */}
                    <div className="flex justify-center mb-8">
                        <Image
                            src="/logo.png"
                            alt="MPS MarinePartSystem"
                            width={200}
                            height={60}
                            className="h-16 w-auto object-contain"
                            priority
                        />
                    </div>

                    {/* Intro Text */}
                    <div className="text-center space-y-2">
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            {t?.signInDescription || "Sign in to your account to access your orders, wishlist, and exclusive deals on marine spare parts."}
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
                                    id="username"
                                    placeholder={t?.emailOrUsername || "E-mail or Username"}
                                    type="text"
                                    autoCapitalize="none"
                                    autoComplete="username"
                                    autoCorrect="off"
                                    className="bg-muted/30 border-none h-12"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    disabled={loading}
                                    required
                                />
                            </div>
                            <div className="relative">
                                <Input
                                    id="password"
                                    placeholder={t?.password || "Password"}
                                    type={showPassword ? "text" : "password"}
                                    autoCapitalize="none"
                                    autoComplete="current-password"
                                    className="bg-muted/30 border-none h-12 pr-10"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={loading}
                                    required
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                    onClick={() => setShowPassword(!showPassword)}
                                    disabled={loading}
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                                    ) : (
                                        <Eye className="h-4 w-4 text-muted-foreground" />
                                    )}
                                    <span className="sr-only">
                                        {showPassword ? (t?.hidePassword || "Hide password") : (t?.showPassword || "Show password")}
                                    </span>
                                </Button>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Link
                                href={`/${lang}/my-account/lost-password?callbackUrl=${encodeURIComponent(callbackUrl)}`}
                                className="text-sm font-medium text-primary hover:underline underline-offset-4"
                            >
                                {t?.forgotPassword || "Forgot password?"}
                            </Link>
                        </div>

                        <Button
                            className="w-full h-12 text-base bg-[#2a3b8f] hover:bg-[#2a3b8f]/90"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    {t?.signingIn || "Signing in..."}
                                </>
                            ) : (
                                t?.login || "Login"
                            )}
                        </Button>
                    </form>

                    {/* Sign Up Link */}
                    <div className="text-center text-sm">
                        {t?.noAccount || "Don't have an account?"}{" "}
                        <Link
                            href={`/${lang}/signup?callbackUrl=${encodeURIComponent(callbackUrl)}`}
                            className="font-medium text-[#2a3b8f] hover:underline underline-offset-4"
                        >
                            {t?.signupNow || "Signup now"}
                        </Link>
                    </div>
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
