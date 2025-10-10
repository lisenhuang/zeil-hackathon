"use client";

import confetti from "canvas-confetti";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FormEvent, useRef, useState } from "react";

import { LogoHomeLink } from "@/components/logo-home-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type SubmissionState = "idle" | "submitting" | "success";

export default function JobApplyPage() {
  const params = useParams<{ jobId: string }>();
  const formRef = useRef<HTMLFormElement | null>(null);
  const [state, setState] = useState<SubmissionState>("idle");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (state === "submitting") {
      return;
    }

    setState("submitting");
    setStatusMessage(null);

    window.setTimeout(() => {
      setState("success");
      setStatusMessage("Application submitted! Await recruiter review and watch your inbox.");
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#7F56FF", "#A78BFA", "#22D3EE"],
      });
      formRef.current?.reset();
    }, 1600);
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(127,86,255,0.16),_transparent_65%)] dark:bg-[radial-gradient(circle_at_top,_rgba(127,86,255,0.3),_transparent_65%)]"
      />

      <header className="flex items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-3">
          <LogoHomeLink />
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Zeil Application</p>
            <h1 className="mt-1 text-2xl font-semibold">Apply to {params.jobId}</h1>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-6 pb-16 md:px-12">
        <section>
          <Card className="border-[#7F56FF]/15 dark:bg-[#0F0A1F]">
            <CardHeader>
              <CardTitle>Application checklist</CardTitle>
              <CardDescription>
                Provide a resume, a short introduction, and optionally a video to strengthen your submission.
              </CardDescription>
            </CardHeader>
          </Card>
        </section>

        <section>
          <Card className="border-border/70 dark:bg-[#0F0A1F]">
            <CardContent className="space-y-6 py-6">
              <form className="space-y-6" onSubmit={handleSubmit} ref={formRef}>
                <div className="space-y-2">
                  <Label htmlFor="resume">Upload resume (PDF)</Label>
                  <Input
                    accept="application/pdf"
                    id="resume"
                    name="resume"
                    required
                    type="file"
                  />
                  <p className="text-xs text-muted-foreground">
                    Upload a PDF up to 10MB. Recruiters will preview this before scheduling interviews.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="introduction">Personal introduction</Label>
                  <Textarea
                    id="introduction"
                    name="introduction"
                    placeholder="Highlight recent work, team impact, and why this role motivates you."
                    required
                    rows={5}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Optional video introduction</Label>
                  <p className="text-xs text-muted-foreground">
                    Record or update your video to give recruiters a 60-second overview of your superpowers.
                  </p>
                  <Link
                    className="inline-flex items-center text-sm font-medium text-[#7F56FF] hover:text-[#6C49E4]"
                    href="/video-recording"
                  >
                    Go to video recording →
                  </Link>
                </div>

                <Button
                  className="w-full bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]"
                  disabled={state === "submitting"}
                  type="submit"
                >
                  {state === "submitting" ? "Submitting..." : "Submit application"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </section>

        <section>
          <Card className="border-[#7F56FF]/20 dark:bg-[#0F0A1F]">
            <CardContent className="py-5">
              {statusMessage ? (
                <p className="text-sm font-medium text-[#7F56FF]">{statusMessage}</p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Tip: mention any Zeil recruiters you have spoken with so far to keep the loop tight.
                </p>
              )}
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="px-6 pb-10 text-xs text-muted-foreground md:px-12">
        Submission data remains local until backend integration is complete. Thanks for testing the Zeil hiring flow.
      </footer>
    </div>
  );
}
