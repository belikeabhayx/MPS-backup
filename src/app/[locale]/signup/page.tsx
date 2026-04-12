"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { register } from "@/lib/auth-client";
import { Loader2, Eye, EyeOff } from "lucide-react";

interface Dictionary {
    auth?: {
        createAccount?: string;
        joinUs?: string;
        firstName?: string;
        lastName?: string;
        username?: string;
        email?: string;
        password?: string;
        createPassword?: string;
        hidePassword?: string;
        showPassword?: string;
        creatingAccount?: string;
        signUp?: string;
        alreadyHaveAccount?: string;
        login?: string;
    };
}

export default function SignupPage() {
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
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);

        const result = await register({
            email,
            username,
            password,
            firstName,
            lastName,
        });

        if (!result.success) {
            setError(result.error);
            setLoading(false);
            return;
        }

        // Redirect to home on success (auto-login handled by API)
        router.push(callbackUrl);
        router.refresh();
    }

    return (
        <div className="grid min-h-screen w-full lg:grid-cols-2">
            {/* Left Column - Signup Form */}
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
                        <h1 className="text-2xl font-semibold tracking-tight">{t?.createAccount || "Create an account"}</h1>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            {t?.joinUs || "Join us to manage your orders and access exclusive marine parts."}
                        </p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    {/* Form */}
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Input
                                    id="firstName"
                                    placeholder={t?.firstName || "First Name"}
                                    type="text"
                                    className="bg-muted/30 border-none h-12"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    disabled={loading}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Input
                                    id="lastName"
                                    placeholder={t?.lastName || "Last Name"}
                                    type="text"
                                    className="bg-muted/30 border-none h-12"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    disabled={loading}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Input
                                id="username"
                                placeholder={t?.username || "Username"}
                                type="text"
                                autoCapitalize="none"
                                autoCorrect="off"
                                className="bg-muted/30 border-none h-12"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                disabled={loading}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Input
                                id="email"
                                placeholder={t?.email || "name@example.com"}
                                type="email"
                                autoCapitalize="none"
                                autoComplete="email"
                                autoCorrect="off"
                                className="bg-muted/30 border-none h-12"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={loading}
                                required
                            />
                        </div>

                        <div className="space-y-2 relative">
                            <Input
                                id="password"
                                placeholder={t?.createPassword || "Create a password"}
                                type={showPassword ? "text" : "password"}
                                className="bg-muted/30 border-none h-12 pr-10"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={loading}
                                required
                                minLength={6}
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

                        <Button
                            className="w-full h-12 text-base bg-[#2a3b8f] hover:bg-[#2a3b8f]/90 mt-2"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    {t?.creatingAccount || "Creating account..."}
                                </>
                            ) : (
                                t?.signUp || "Sign Up"
                            )}
                        </Button>
                    </form>

                    {/* Login Link */}
                    <div className="text-center text-sm">
                        {t?.alreadyHaveAccount || "Already have an account?"}{" "}
                        <Link
                            href={`/${lang}/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}
                            className="font-medium text-[#2a3b8f] hover:underline underline-offset-4"
                        >
                            {t?.login || "Login"}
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
