"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMemo } from "react";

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

type JobDetail = {
  id: string;
  title: string;
  team: string;
  location: string;
  summary: string;
  requirements: string[];
  recruiterNotes: string[];
  candidateMatch: number;
};

const jobDetailMock: JobDetail = {
  id: "design-systems-specialist",
  title: "Design Systems Specialist",
  team: "Zeil Platform Experience",
  location: "Remote, North America",
  summary:
    "Partner with recruiters and product mentors to evolve Zeil’s design system. You will ensure candidate and recruiter dashboards stay consistent as we iterate during the hackathon.",
  requirements: [
    "Translate product requirements into scalable UI patterns.",
    "Collaborate with engineering on accessible, performant components.",
    "Audit candidate experiences and recommend usability improvements.",
    "Document guidelines that empower hiring teams to move faster.",
  ],
  recruiterNotes: [
    "Candidates with portfolio examples of live design systems are prioritized.",
    "Ability to present findings to cross-functional audiences is essential.",
  ],
  candidateMatch: 87,
};

export default function JobDetailPage() {
  const params = useParams<{ jobId: string }>();
  const router = useRouter();

  const job = useMemo(() => jobDetailMock, []);

  const insight =
    job.candidateMatch >= 90
      ? "You are a stellar fit for this role. Expect a recruiter to follow up quickly."
      : job.candidateMatch >= 80
      ? "Strong alignment—highlight your system thinking examples when you apply."
      : "Good fit. Consider sharpening examples that connect directly to the requirements.";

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
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Zeil Roles</p>
            <h1 className="mt-1 text-2xl font-semibold">{job.title}</h1>
            <p className="text-xs text-muted-foreground">
              {job.team} · {job.location}
            </p>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 pb-16 md:px-12">
        <section>
          <Card className="border-[#7F56FF]/15 shadow-[0_20px_55px_-30px_rgba(127,86,255,0.7)] dark:bg-[#0F0A1F]">
            <CardHeader>
              <CardTitle>Role overview</CardTitle>
              <CardDescription>{job.summary}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Candidate to role match</p>
                <p className="text-4xl font-semibold text-[#7F56FF]">
                  {job.candidateMatch}
                  <span className="text-lg text-muted-foreground">%</span>
                </p>
                <p className="text-sm text-muted-foreground">{insight}</p>
              </div>
              <Button
                className="bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]"
                onClick={() => router.push(`/jobs/${params.jobId}/apply`)}
              >
                Apply for this role
              </Button>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <Card className="border-border/70 dark:bg-[#0F0A1F]">
            <CardHeader>
              <CardTitle>Key responsibilities</CardTitle>
              <CardDescription>
                Recruiters will prioritize candidates who can demonstrate these outcomes.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                {job.requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border/70 dark:bg-[#0F0A1F]">
            <CardHeader>
              <CardTitle>Recruiter notes</CardTitle>
              <CardDescription>
                Insights shared during the Zeil Hackathon to help you tailor your application.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {job.recruiterNotes.map((note) => (
                  <li
                    className="rounded-lg border border-dashed border-[#7F56FF]/30 bg-[#7F56FF0C] p-3"
                    key={note}
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <section>
          <Card className="border-border/70 dark:bg-[#0F0A1F]">
            <CardHeader>
              <CardTitle>Prepare your submission</CardTitle>
              <CardDescription>
                Combine your resume, video introduction, and assessment results to stand out.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <p>Before you apply, we recommend:</p>
              <ul className="list-disc space-y-2 pl-5">
                <li>Reviewing your transcript confirmation status.</li>
                <li>Finishing the critical thinking test to boost your profile strength.</li>
                <li>Recording a tailored video introduction that speaks to this role.</li>
              </ul>
              <Link className="text-[#7F56FF] hover:text-[#6C49E4]" href="/video-recording">
                Record or update your video introduction →
              </Link>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
