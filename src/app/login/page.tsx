
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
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
                            Lorem ipsum dolor sit amet consectetur. Nisl sed auctor convallis
                            tellus ullamcorper quisque dolor tempor. Gravida fermentum
                            volutpat scelerisque sed aliquet. Ultrices mauris at tincidunt.
                        </p>
                    </div>

                    {/* Form */}
                    <form className="space-y-6">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Input
                                    id="email"
                                    placeholder="E-mail"
                                    type="email"
                                    autoCapitalize="none"
                                    autoComplete="email"
                                    autoCorrect="off"
                                    className="bg-muted/30 border-none h-12"
                                />
                            </div>
                            <div className="space-y-2">
                                <Input
                                    id="password"
                                    placeholder="Password"
                                    type="password"
                                    autoCapitalize="none"
                                    autoComplete="current-password"
                                    className="bg-muted/30 border-none h-12"
                                />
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

                        <Button className="w-full h-12 text-base bg-[#2a3b8f] hover:bg-[#2a3b8f]/90" type="submit">
                            Login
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
