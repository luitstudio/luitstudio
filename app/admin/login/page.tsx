"use client";

import { Eye, EyeOff, Globe } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/admin/studio-original/ui/button";
import { Input } from "@/components/admin/studio-original/ui/input";
import { Logo } from "@/components/shared/Logo";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError("");
    const { error: signInError } = await createClient().auth.signInWithPassword({ email, password });
    if (signInError) { setError(signInError.message); setLoading(false); return; }
    router.replace("/admin"); router.refresh();
  }

  return <main className="studio-original dark min-h-dvh bg-background text-foreground" data-studio-theme="dark"><div className="grid min-h-dvh justify-center p-2 lg:grid-cols-2">
    <section className="relative order-1 flex h-full bg-background"><div className="mx-auto flex w-full flex-col justify-center space-y-8 px-6 sm:w-[350px] sm:px-0"><div className="space-y-2 text-center"><h1 className="text-3xl font-medium">Login to your account</h1><p className="text-muted-foreground text-sm">Please enter your details to login.</p></div><form noValidate onSubmit={handleSubmit} className="space-y-4"><div className="grid gap-1.5"><label htmlFor="login-email" className="text-sm font-medium">Email Address</label><Input id="login-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} aria-invalid={Boolean(error)} /></div><div className="grid gap-1.5"><label htmlFor="login-password" className="text-sm font-medium">Password</label><div className="relative"><Input id="login-password" name="password" type={showPassword ? "text" : "password"} placeholder="••••••••" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} aria-invalid={Boolean(error)} className="pr-10" /><Button type="button" variant="ghost" size="icon-sm" className="absolute top-0 right-0" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff /> : <Eye />}</Button></div></div>{error && <p role="alert" className="text-destructive text-sm">{error}</p>}<Button className="w-full" type="submit" disabled={loading}>{loading ? "Logging in…" : "Login"}</Button></form></div><div className="absolute bottom-5 flex w-full justify-between px-6 text-sm sm:px-10"><span>© {new Date().getFullYear()} Luit Studio</span><span className="flex items-center gap-1"><Globe className="text-muted-foreground size-4" />ENG</span></div></section>
    <aside className="admin-auth-brand relative order-2 hidden h-full rounded-3xl bg-white text-neutral-950 lg:flex"><div className="absolute top-10 space-y-1 px-10"><Logo className="h-auto w-36" priority /><h2 className="text-2xl font-medium">Luit Studio</h2><p className="text-sm">Design. Build. Launch. Repeat.</p></div><div className="absolute bottom-10 w-full px-10"><div className="max-w-sm space-y-1"><h3 className="font-medium">Studio Workspace</h3><p className="text-sm">Manage your content, team, enquiries and academy from one place.</p></div></div></aside>
  </div></main>;
}
