"use client";

import { useParams } from "next/navigation";
import { useMemo, useState } from "react";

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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type ApplicantDetail = {
  id: string;
  name: string;
  location: string;
  roleId: string;
  roleTitle: string;
  match: number;
  strengths: string[];
  gaps: string[];
  resumeUrl: string;
  resumeName: string;
  submittedAt: string;
  videoPreview: string;
};

const applicantMock: ApplicantDetail = {
  id: "cand_zeil_1834",
  name: "Jordan Blake",
  location: "Seattle, WA",
  roleId: "design-systems-specialist",
  roleTitle: "Design Systems Specialist",
  match: 94,
  strengths: [
    "Led cross-platform design system adoption at venture-backed startup.",
    "Completed critical thinking test with a score of 92/100.",
    "Transcript verified by Zeil partner university.",
  ],
  gaps: [
    "Needs more detail on developer collaboration workflow.",
    "Video introduction references older portfolio links—confirm updates.",
  ],
  resumeUrl: "/mock-cv.pdf",
  resumeName: "jordan-blake-resume.pdf",
  submittedAt: "12 minutes ago",
  videoPreview: "/mock-introduction.mp4",
};

type DecisionType = "ignore" | "invite";

export default function ApplicantDetailPage() {
  useParams<{ jobId: string; applicantId: string }>();
  const applicant = useMemo(() => applicantMock, []);
  const [decision, setDecision] = useState<DecisionType | null>(null);
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDecision = (action: DecisionType) => {
    if (!reason.trim()) {
      setError("Please provide a rationale before proceeding.");
      setMessage(null);
      return;
    }

    setDecision(action);
    setError(null);
    setMessage(
      action === "invite"
        ? `Interview invite sent to ${applicant.name} with your note.`
        : `Application archived with feedback for ${applicant.name}.`
    );
    setReason("");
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
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Applicant review</p>
            <h1 className="mt-1 text-2xl font-semibold">{applicant.name}</h1>
            <p className="text-xs text-muted-foreground">
              {applicant.roleTitle} · {applicant.location} · Match {applicant.match}%
            </p>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 pb-16 md:px-12">
        <section className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <Card className="border-[#7F56FF]/15 shadow-[0_20px_55px_-35px_rgba(127,86,255,0.8)] dark:bg-[#0F0A1F]">
            <CardHeader>
              <CardTitle>Application overview</CardTitle>
              <CardDescription>
                Submitted {applicant.submittedAt}. Review highlights and supporting material before you decide.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Strength signals</p>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                  {applicant.strengths.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Follow-up notes</p>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                  {applicant.gaps.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/70 dark:bg-[#0F0A1F]">
            <CardHeader>
              <CardTitle>Resume preview</CardTitle>
              <CardDescription>
                Ensure the candidate’s resume aligns with the role requirements before moving them forward.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="relative overflow-hidden rounded-lg border border-border/70 bg-card/70">
                <iframe
                  className="h-80 w-full"
                  src={`${applicant.resumeUrl}#toolbar=0&view=FitH`}
                  title="Resume preview"
                />
              </div>
              <Button asChild variant="secondary">
                <a download={applicant.resumeName} href={applicant.resumeUrl} rel="noopener noreferrer" target="_blank">
                  Download resume
                </a>
              </Button>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <Card className="border-border/70 dark:bg-[#0F0A1F]">
            <CardHeader>
              <CardTitle>Video introduction</CardTitle>
              <CardDescription>
                Review the candidate’s mock video to evaluate communication and storytelling.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <video
                className="aspect-video w-full rounded-lg border border-border/70 bg-black"
                controls
                src={applicant.videoPreview}
              />
            </CardContent>
          </Card>

          <Card className="border-[#7F56FF]/20 dark:bg-[#0F0A1F]">
            <CardHeader>
              <CardTitle>Next steps</CardTitle>
              <CardDescription>
                Share a reason so the candidate understands the decision and the team can track trends.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="decision-reason">Rationale</Label>
                  <Textarea
                    id="decision-reason"
                    placeholder="Summarize your recommendation and context for the candidate."
                    value={reason}
                    onChange={(event) => setReason(event.target.value)}
                    rows={5}
                  />
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    className="flex-1 bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]"
                    onClick={() => handleDecision("invite")}
                    type="button"
                  >
                    Send interview invite
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={() => handleDecision("ignore")}
                    type="button"
                    variant="outline"
                  >
                    Archive application
                  </Button>
                </div>
              </div>
              {error ? <p className="mt-3 text-sm text-destructive">{error}</p> : null}
              {message ? (
                <p className="mt-3 text-sm text-[#7F56FF]">
                  {message} Decision logged as {decision === "invite" ? "interview invite" : "archived"}.
                </p>
              ) : null}
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="px-6 pb-10 text-xs text-muted-foreground md:px-12">
        Applicant details are mock data for the Zeil Hackathon prototype. Sync with ATS workflows when APIs are available.
      </footer>
    </div>
  );
}
