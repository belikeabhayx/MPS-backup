"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { lostPassword, resetPassword } from "@/lib/auth-client";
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
    resetPassword?: {
        title?: string;
        description?: string;
        newPassword?: string;
        confirmPassword?: string;
        submitButton?: string;
        backToLogin?: string;
        successMessage?: string;
        errorMessage?: string;
        passwordMismatch?: string;
        missingParams?: string;
    };
}

function LostPasswordForm({ dict, lang }: { dict: Dictionary, lang: string }) {
    const t = dict?.lostPassword;
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl") || `/${lang}`;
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

    if (success) {
        return (
            <div className="text-center space-y-6 py-8">
                <div className="flex justify-center">
                    <CheckCircle2 className="h-16 w-16 text-green-500" />
                </div>
                <div className="space-y-2">
                    <h1 className="text-2xl font-bold tracking-tight text-[#2a3b8f]">
                        Check your email
                    </h1>
                    <p className="text-muted-foreground text-sm leading-relaxed mt-4">
                        {t?.successMessage || "A password reset email has been sent to the email address on file for your account, but may take several minutes to show up in your inbox. Please wait at least 10 minutes before attempting another reset."}
                    </p>
                </div>
                <Button
                    className="w-full h-12 text-base bg-[#2a3b8f] hover:bg-[#2a3b8f]/90"
                    asChild
                >
                    <Link href={`/${lang}/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}>
                        {t?.backToLogin || "Back to Login"}
                    </Link>
                </Button>
            </div>
        );
    }

    return (
        <>
            <div className="text-center space-y-2">
                <h1 className="text-2xl font-bold tracking-tight text-[#2a3b8f]">
                    {t?.title || "Lost Password"}
                </h1>
                <p className="text-muted-foreground text-sm leading-relaxed">
                    {t?.description || "Lost your password? Please enter your username or email address. You will receive a link to create a new password via email."}
                </p>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    {error}
                </div>
            )}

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
                        href={`/${lang}/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}
                        className="text-sm font-medium text-primary hover:underline flex items-center gap-2"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        {t?.backToLogin || "Back to Login"}
                    </Link>
                </div>
            </form>
        </>
    );
}


function ResetPasswordForm({ dict, lang, resetKey, login }: { dict: Dictionary, lang: string, resetKey: string, login: string }) {
    const t = dict?.resetPassword;
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl") || `/${lang}`;
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError(t?.passwordMismatch || "Passwords do not match.");
            return;
        }

        setLoading(true);

        const result = await resetPassword(login, resetKey, password);

        if (!result.success) {
            setError(result.message || t?.errorMessage || "Could not reset password. Please try again or request a new link.");
            setLoading(false);
            return;
        }

        setSuccess(true);
        setLoading(false);
    }

    if (success) {
        return (
            <div className="text-center space-y-6 py-8">
                <div className="flex justify-center">
                    <CheckCircle2 className="h-16 w-16 text-green-500" />
                </div>
                <div className="space-y-2">
                    <h1 className="text-2xl font-bold tracking-tight text-[#2a3b8f]">
                        Password Reset Successfully
                    </h1>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                        {t?.successMessage || "Your password has been successfully updated. You can now login with your new password."}
                    </p>
                </div>
                <Button
                    className="w-full h-12 text-base bg-[#2a3b8f] hover:bg-[#2a3b8f]/90"
                    asChild
                >
                    <Link href={`/${lang}/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}>
                        {t?.backToLogin || "Back to Login"}
                    </Link>
                </Button>
            </div>
        );
    }

    return (
        <>
            <div className="text-center space-y-2 mb-6">
                <h1 className="text-2xl font-bold tracking-tight text-[#2a3b8f]">
                    {t?.title || "Set New Password"}
                </h1>
                <p className="text-muted-foreground text-sm leading-relaxed">
                    {t?.description || "Please enter your new password below."}
                </p>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-6">
                    {error}
                </div>
            )}

            <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-4">
                    <div className="space-y-2">
                        <Input
                            id="password"
                            placeholder={t?.newPassword || "New Password"}
                            type="password"
                            className="bg-muted/30 border-none h-12"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={loading}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <Input
                            id="confirmPassword"
                            placeholder={t?.confirmPassword || "Confirm New Password"}
                            type="password"
                            className="bg-muted/30 border-none h-12"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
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
                            {t?.submitButton || "Reset Password"}
                        </>
                    ) : (
                        t?.submitButton || "Reset Password"
                    )}
                </Button>

                <div className="flex justify-center mt-4">
                    <Link
                        href={`/${lang}/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}
                        className="text-sm font-medium text-primary hover:underline flex items-center gap-2"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        {t?.backToLogin || "Back to Login"}
                    </Link>
                </div>
            </form>
        </>
    );
}

function PasswordFormsContent() {
    const params = useParams();
    const searchParams = useSearchParams();
    const lang = (params?.locale as string) || 'en';
    const [dict, setDict] = useState<Dictionary>({});

    const key = searchParams.get('key');
    const login = searchParams.get('login');

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    if (key && login) {
        return <ResetPasswordForm dict={dict} lang={lang} resetKey={key} login={login} />;
    }

    return <LostPasswordForm dict={dict} lang={lang} />;
}

export default function LostPasswordPage() {
    const params = useParams();
    const lang = (params?.locale as string) || 'en';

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

                    <Suspense fallback={<div className="flex justify-center py-8"><Loader2 className="h-8 w-8 animate-spin text-[#2a3b8f]" /></div>}>
                        <PasswordFormsContent />
                    </Suspense>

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
