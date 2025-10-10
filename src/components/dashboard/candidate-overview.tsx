"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type StageKey = "new" | "screening" | "interview" | "submitted" | "rejected";

type JobSummary = {
  id: string;
  title: string;
  team: string;
  location: string;
  match: number;
  tags: string[];
  stage: StageKey;
};

const JOBS: JobSummary[] = [
  {
    id: "design-systems-specialist",
    title: "Design Systems Specialist",
    team: "Zeil Platform Experience",
    location: "Remote, North America",
    match: 87,
    tags: ["Design Systems", "Figma", "Accessibility"],
    stage: "screening",
  },
  {
    id: "frontend-mentor",
    title: "Frontend Mentor",
    team: "Zeil Launchpad Guild",
    location: "Hybrid, Austin TX",
    match: 92,
    tags: ["React", "TypeScript", "Mentorship"],
    stage: "interview",
  },
  {
    id: "product-ops-analyst",
    title: "Product Operations Analyst",
    team: "Zeil Talent Intelligence",
    location: "Remote, EU time zones",
    match: 78,
    tags: ["Analytics", "Process Design", "Cross-functional"],
    stage: "submitted",
  },
  {
    id: "customer-success-lead",
    title: "Customer Success Lead",
    team: "Zeil Partner Relations",
    location: "Remote, LATAM",
    match: 69,
    tags: ["Customer Success", "Playbooks", "B2B"],
    stage: "new",
  },
  {
    id: "devrel-strategist",
    title: "Developer Relations Strategist",
    team: "Zeil Ecosystem Growth",
    location: "Hybrid, NYC",
    match: 74,
    tags: ["Community", "Docs", "Workshops"],
    stage: "rejected",
  },
];

const STAGE_ORDER: StageKey[] = ["new", "screening", "interview", "submitted", "rejected"];

const STAGE_LABELS: Record<StageKey, string> = {
  new: "New roles",
  screening: "In pre-screen",
  interview: "Interview invites",
  submitted: "Submitted applications",
  rejected: "Not moving forward",
};

export function CandidateOverview() {
  const [stageFilter, setStageFilter] = useState<StageKey>("new");

  const visibleJobs = useMemo(
    () => JOBS.filter((job) => job.stage === stageFilter),
    [stageFilter]
  );

  return (
    <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <Card className="border-[#7F56FF]/20 shadow-[0_20px_55px_-30px_rgba(127,86,255,0.8)] dark:bg-[#0F0A1F]">
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <CardTitle>Candidate workspace</CardTitle>
              <CardDescription>
                Review featured roles curated for your skills and submit quick introductions to hiring teams.
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-medium">
              {STAGE_ORDER.map((stage) => (
                <button
                  className={`rounded-full border px-3 py-1 transition ${
                    stageFilter === stage
                      ? "border-[#7F56FF] bg-[#7F56FF1A] text-[#7F56FF]"
                      : "border-border/70 text-muted-foreground hover:border-[#7F56FF]/60 hover:text-foreground"
                  }`}
                  key={stage}
                  onClick={() => setStageFilter(stage)}
                  type="button"
                >
                  {STAGE_LABELS[stage]}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-4">
            <p className="text-sm font-medium text-foreground">
              {visibleJobs.length > 0
                ? STAGE_LABELS[stageFilter]
                : "Nothing in this stage yet—try another filter."}
            </p>
            <div className="grid gap-3">
              {visibleJobs.map((job) => (
                <Link key={job.id} href={`/jobs/${job.id}`} className="group">
                  <article className="flex flex-col gap-3 rounded-xl border border-border/80 bg-card/80 p-4 transition hover:border-[#7F56FF]/60 hover:shadow-[0_20px_50px_-25px_rgba(127,86,255,0.6)]">
                    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                      <div>
                        <h3 className="text-base font-semibold text-foreground">{job.title}</h3>
                        <p className="text-xs uppercase text-muted-foreground">{job.team}</p>
                      </div>
                      <div className="flex items-center gap-2 rounded-full border border-[#7F56FF]/40 bg-[#7F56FF15] px-3 py-1 text-sm font-semibold text-[#7F56FF]">
                        {job.match}% match
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                      <span className="rounded-full border border-border/70 px-2 py-1">{job.location}</span>
                      {job.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-border/70 px-2 py-1">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-[#7F56FF] opacity-0 transition group-hover:opacity-100">
                      View details →
                    </p>
                  </article>
                </Link>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Recommended next steps</p>
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              <li>Complete the critical thinking test to strengthen your profile.</li>
              <li>Record a tailored video introduction for your top role.</li>
              <li>Track recruiter feedback once interviews are scheduled.</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button className="bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]">
              Browse all roles
            </Button>
            <Button
              asChild
              className="bg-[#1E293B] text-white hover:bg-[#111827] dark:bg-[#94A3B8] dark:text-slate-950 dark:hover:bg-[#E2E8F0]"
              variant="secondary"
            >
              <Link href="/critical-thinking-test">Launch critical thinking test</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card className="border-border/70 dark:bg-[#0F0A1F]">
        <CardHeader>
          <CardTitle>Profile strength</CardTitle>
          <CardDescription>
            Finish the highlighted tasks to position your application at the top of recruiter dashboards.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="rounded-md border border-border/70 bg-card/70 p-4">
            <p className="text-sm font-medium text-foreground">Transcript verification</p>
            <p className="text-xs text-muted-foreground">
              Pending - share your transcript link so academic teams can confirm your record.
            </p>
          </div>
          <div className="rounded-md border border-border/70 bg-card/70 p-4">
            <p className="text-sm font-medium text-foreground">Portfolio showcase</p>
            <p className="text-xs text-muted-foreground">
              Upload one flagship project to demonstrate product craftsmanship.
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
