"use client";

import { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const STORAGE_KEY = "zeil_user";

const providers = [
  {
    id: "google",
    label: "Google",
    className:
      "w-full justify-center gap-2 bg-white text-[#1F1F1F] shadow-sm hover:bg-[#F4F4F4] border border-border/60 text-sm font-medium",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12.24 10.12v3.77h5.35c-.22 1.39-1.62 4.07-5.35 4.07-3.22 0-5.86-2.67-5.86-5.97 0-3.3 2.64-5.97 5.86-5.97 1.83 0 3.06.79 3.76 1.47l2.56-2.48C17.28 3.27 14.99 2 12.24 2 7.2 2 3 6.15 3 11s4.2 9 9.24 9c5.33 0 8.88-3.75 8.88-9.03 0-.61-.06-1.07-.14-1.55H12.24Z"
          fill="#4285F4"
        />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    className:
      "w-full justify-center gap-2 bg-[#0A66C2] text-white hover:bg-[#0B5CAD] text-sm font-medium",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M20.45 20.45h-3.56v-5.6c0-1.34-.48-2.26-1.69-2.26-.92 0-1.48.62-1.72 1.22-.09.22-.11.53-.11.83v5.81H9.81s.05-9.43 0-10.41h3.56v1.48c.47-.72 1.3-1.75 3.15-1.75 2.3 0 4.03 1.5 4.03 4.73v5.95ZM5.34 8.56h-.02c-1.18 0-1.94-.79-1.94-1.79 0-1.02.79-1.8 2-1.8s1.94.78 1.96 1.8c0 1-.75 1.79-2 1.79ZM7.13 20.45H3.56V10.04h3.57v10.41ZM22.22 0H1.77C.79 0 0 .75 0 1.68v20.63C0 23.25.79 24 1.77 24h20.45c.98 0 1.78-.75 1.78-1.69V1.68C24 .75 23.2 0 22.22 0Z" />
      </svg>
    ),
  },
  {
    id: "github",
    label: "GitHub",
    className:
      "w-full justify-center gap-2 bg-[#1F1F1F] text-white hover:bg-black text-sm font-medium",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.94.58.13.79-.25.79-.55 0-.27-.01-1.17-.02-2.13-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.28-1.7-1.28-1.7-1.04-.71.08-.69.08-.69 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.68 1.25 3.33.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18.92-.26 1.9-.39 2.88-.39.98 0 1.96.13 2.88.39 2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.68 5.39-5.24 5.67.41.35.77 1.05.77 2.12 0 1.54-.01 2.78-.01 3.15 0 .3.21.68.8.56C20.22 21.39 23.5 17.09 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    ),
  },
];

export default function LoginPage() {
  const router = useRouter();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "").trim();

    if (!email || !password) {
      return;
    }

    const name =
      email.split("@")[0]?.replace(/[\W_]+/g, " ").trim() || "Zeil Talent Member";
    const session = {
      id: typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}`,
      name: name || "Zeil Talent Member",
      role: "candidate" as const,
      email,
    };

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    router.replace("/");
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(127,86,255,0.15),_transparent_60%)] dark:bg-[radial-gradient(circle_at_top,_rgba(127,86,255,0.3),_transparent_60%)]"
      />
      <header className="flex items-center justify-between px-6 py-5 md:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7F56FF] shadow-lg shadow-[#7F56FF]/40">
            <Image
              alt="Zeil logo"
              className="rounded-lg"
              height={36}
              src="/zeil-logo.svg"
              width={36}
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
              Zeil Hackathon
            </p>
            <p className="text-lg font-semibold">Match Talent. Build Teams.</p>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12 px-6 pb-16 md:flex-row md:items-center md:gap-16 md:px-10">
        <section className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">
          <span className="inline-flex items-center rounded-full bg-[#7F56FF0D] px-3 py-1 text-xs font-semibold text-[#7F56FF] ring-1 ring-[#7F56FF]/20">
            Login
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
            Return to the Zeil hiring workspace
          </h1>
          <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
            Review candidate pipelines, refine role briefs, and sync feedback with
            hiring partners. We are building this recruitment experience live during
            the Zeil Hackathon, so every insight you log shapes the next sprint.
          </p>
          <ul className="mt-8 grid w-full gap-4 text-left sm:grid-cols-2">
            <li className="flex items-start gap-3 rounded-xl border border-border/80 bg-card/70 p-4 backdrop-blur transition hover:border-[#7F56FF]/60 hover:shadow-[0_10px_35px_-20px_rgba(127,86,255,0.8)] dark:hover:border-[#A594FF]/60">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#7F56FF]" />
              <div>
                <p className="font-medium">Shared hiring boards</p>
                <p className="text-sm text-muted-foreground">
                  Track candidate progress, interview notes, and job status in one collaborative view.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 rounded-xl border border-border/80 bg-card/70 p-4 backdrop-blur transition hover:border-[#7F56FF]/60 hover:shadow-[0_10px_35px_-20px_rgba(127,86,255,0.8)] dark:hover:border-[#A594FF]/60">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#7F56FF]" />
              <div>
                <p className="font-medium">Candidate-first insights</p>
                <p className="text-sm text-muted-foreground">
                  Capture candidate expectations and recruiter feedback to level up each iteration.
                </p>
              </div>
            </li>
          </ul>
        </section>

        <Card className="w-full max-w-md border-[#7F56FF]/20 shadow-[0_20px_50px_-25px_rgba(127,86,255,0.65)] dark:bg-[#0F0A1F]">
          <CardHeader className="space-y-3">
            <CardTitle className="text-2xl font-semibold">
              Welcome back
            </CardTitle>
            <CardDescription>
              Sign in with your email to keep building our Zeil recruitment platform
              alongside candidates and hiring managers.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  type="email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  required
                  type="password"
                />
              </div>
              <Button
                className="w-full bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]"
                type="submit"
              >
                Sign in
              </Button>
            </form>
            <div className="my-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                or continue with
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>
            <div className="grid gap-3">
              {providers.map((provider) => (
                <Button
                  className={provider.className}
                  key={provider.id}
                  type="button"
                >
                  {provider.icon}
                  Login with {provider.label}
                </Button>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              New to this Zeil Hackathon build?{" "}
              <Link
                className="font-medium text-[#7F56FF] hover:text-[#6C49E4]"
                href="/register"
              >
                Create an account
              </Link>
            </p>
          </CardContent>
        </Card>
      </main>
      <footer className="px-6 pb-8 text-sm text-muted-foreground md:px-10">
        Built live at the Zeil Hackathon to empower candidates and recruiters to connect faster.
      </footer>
    </div>
  );
}
