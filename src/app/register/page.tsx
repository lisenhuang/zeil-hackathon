"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const STORAGE_KEY = "zeil_user";

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<"candidate" | "recruiter">("candidate");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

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
      role,
      email,
    };

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    router.replace("/");
  };

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(127,86,255,0.18),_transparent_60%)] dark:bg-[radial-gradient(circle_at_top,_rgba(127,86,255,0.35),_transparent_60%)]"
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
            <p className="text-lg font-semibold">Hire Smarter. Grow Faster.</p>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12 px-6 pb-16 md:flex-row md:items-center md:gap-16 md:px-10">
        <section className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">
          <span className="inline-flex items-center rounded-full bg-[#7F56FF0D] px-3 py-1 text-xs font-semibold text-[#7F56FF] ring-1 ring-[#7F56FF]/20">
            Register
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
            Join the Zeil talent marketplace build
          </h1>
          <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
            Candidates can create standout profiles while recruiters curate roles,
            all while we prototype the future of hiring in this Zeil Hackathon sprint.
          </p>
          <ul className="mt-8 grid w-full gap-4 text-left sm:grid-cols-2">
            <li className="flex items-start gap-3 rounded-xl border border-border/80 bg-card/70 p-4 backdrop-blur transition hover:border-[#7F56FF]/60 hover:shadow-[0_10px_35px_-20px_rgba(127,86,255,0.8)] dark:hover:border-[#A594FF]/60">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#7F56FF]" />
              <div>
                <p className="font-medium">Candidate portfolios</p>
                <p className="text-sm text-muted-foreground">
                  Share case studies, shipping highlights, and role interests in seconds.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 rounded-xl border border-border/80 bg-card/70 p-4 backdrop-blur transition hover:border-[#7F56FF]/60 hover:shadow-[0_10px_35px_-20px_rgba(127,86,255,0.8)] dark:hover:border-[#A594FF]/60">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#7F56FF]" />
              <div>
                <p className="font-medium">Recruiter dashboards</p>
                <p className="text-sm text-muted-foreground">
                  Evaluate pipelines, plan interviews, and feed insights straight into our hackathon roadmap.
                </p>
              </div>
            </li>
          </ul>
        </section>

        <Card className="w-full max-w-md border-[#7F56FF]/20 shadow-[0_20px_50px_-25px_rgba(127,86,255,0.65)] dark:bg-[#0F0A1F]">
          <CardHeader className="space-y-3">
            <CardTitle className="text-2xl font-semibold">
              Create an account
            </CardTitle>
            <CardDescription>
              Use your email and a secure password to help us test and evolve this Zeil recruitment experience.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <fieldset className="space-y-3">
                <legend className="text-sm font-medium text-foreground">
                  Choose your role
                </legend>
                <RadioGroup
                  className="gap-3"
                  onValueChange={(value) => setRole(value as "candidate" | "recruiter")}
                  value={role}
                >
                  <label
                    className="flex cursor-pointer items-start gap-3 rounded-lg border border-border/80 bg-card/70 p-3 transition hover:border-[#7F56FF]/60 hover:shadow-[0_10px_35px_-22px_rgba(127,86,255,0.9)]"
                    htmlFor="role-candidate"
                  >
                    <RadioGroupItem id="role-candidate" value="candidate" />
                    <span className="space-y-1">
                      <span className="block text-sm font-medium">
                        Candidate
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        Showcase skills, share portfolios, and get matched to the
                        teams we are helping recruiters build.
                      </span>
                    </span>
                  </label>
                  <label
                    className="flex cursor-pointer items-start gap-3 rounded-lg border border-border/80 bg-card/70 p-3 transition hover:border-[#7F56FF]/60 hover:shadow-[0_10px_35px_-22px_rgba(127,86,255,0.9)]"
                    htmlFor="role-recruiter"
                  >
                    <RadioGroupItem id="role-recruiter" value="recruiter" />
                    <span className="space-y-1">
                      <span className="block text-sm font-medium">
                        Recruiter
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        Publish roles, rank applicants, and direct feedback into our live hackathon roadmap.
                      </span>
                    </span>
                  </label>
                </RadioGroup>
              </fieldset>
              <div className="space-y-2">
                <Label htmlFor="register-email">Email</Label>
                <Input
                  id="register-email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  type="email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-password">Password</Label>
                <Input
                  id="register-password"
                  name="password"
                  placeholder="Create a strong password"
                  required
                  type="password"
                />
              </div>
              <Button
                className="w-full bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]"
                type="submit"
              >
                Sign up
              </Button>
            </form>
            <p className="mt-6 text-sm text-muted-foreground">
              Already supporting the build?{" "}
              <Link
                className="font-medium text-[#7F56FF] hover:text-[#6C49E4]"
                href="/login"
              >
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </main>
      <footer className="px-6 pb-8 text-sm text-muted-foreground md:px-10">
        Designed during the Zeil Hackathon to connect ambitious teams with the right talent.
      </footer>
    </div>
  );
}
