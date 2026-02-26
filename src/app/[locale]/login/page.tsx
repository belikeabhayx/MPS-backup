"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { login } from "@/lib/auth-client";
import { Loader2, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
    const router = useRouter();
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

        router.push("/");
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
                            Sign in to your account to access your orders,
                            wishlist, and exclusive deals on marine spare parts.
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
                                    placeholder="E-mail or Username"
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
                                    placeholder="Password"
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
                                        {showPassword ? "Hide password" : "Show password"}
                                    </span>
                                </Button>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Link
                                href="/forgot-password"
                                className="text-sm font-medium text-primary hover:underline underline-offset-4"
                            >
                                Forgot password?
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
                                    Signing in...
                                </>
                            ) : (
                                "Login"
                            )}
                        </Button>
                    </form>

                    {/* Sign Up Link */}
                    <div className="text-center text-sm">
                        Don&apos;t have an account?{" "}
                        <Link
                            href="/signup"
                            className="font-medium text-[#2a3b8f] hover:underline underline-offset-4"
                        >
                            Signup now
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
