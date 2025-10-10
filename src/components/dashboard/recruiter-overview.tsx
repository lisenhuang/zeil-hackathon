import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type ApplicantSummary = {
  id: string;
  name: string;
  roleId: string;
  roleTitle: string;
  match: number;
  signals: string[];
  submittedAt: string;
};

const APPLICANTS: ApplicantSummary[] = [
  {
    id: "cand_zeil_1834",
    name: "Jordan Blake",
    roleId: "design-systems-specialist",
    roleTitle: "Design Systems Specialist",
    match: 94,
    signals: ["Transcript Verified", "Critical Thinking Score: 92"],
    submittedAt: "12 minutes ago",
  },
  {
    id: "cand_zeil_2765",
    name: "Mia Chen",
    roleId: "design-systems-specialist",
    roleTitle: "Design Systems Specialist",
    match: 88,
    signals: ["Video Intro Submitted", "Portfolio: UI Systems"],
    submittedAt: "28 minutes ago",
  },
  {
    id: "cand_zeil_3120",
    name: "Enzo Martins",
    roleId: "product-ops-analyst",
    roleTitle: "Product Operations Analyst",
    match: 81,
    signals: ["Transcript Pending", "Critical Thinking Score: 86"],
    submittedAt: "1 hour ago",
  },
];

export function RecruiterOverview() {
  return (
    <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <Card className="border-[#7F56FF]/20 shadow-[0_20px_55px_-30px_rgba(127,86,255,0.8)] dark:bg-[#0F0A1F]">
        <CardHeader>
          <CardTitle>Recruiter workspace</CardTitle>
          <CardDescription>
            Monitor talent pipelines, validate credentials, and move standout candidates into interviews.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="rounded-lg border border-dashed border-[#7F56FF]/30 bg-[#7F56FF0F] p-5">
            <p className="text-sm font-medium text-foreground">Active search</p>
            <p className="mt-1 text-base font-semibold text-foreground">
              Product Design Sprint – Zeil Platform Team
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              18 applicants have completed transcripts and critical thinking tests. Review top matches and send invites.
            </p>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Latest hire-ready applicants</p>
            <div className="space-y-3">
              {APPLICANTS.map((applicant) => (
                <Link
                  key={applicant.id}
                  className="group block rounded-xl border border-border/80 bg-card/80 p-4 transition hover:border-[#7F56FF]/60 hover:shadow-[0_20px_50px_-25px_rgba(127,86,255,0.6)]"
                  href={`/jobs/${applicant.roleId}/applicants/${applicant.id}`}
                >
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{applicant.name}</p>
                      <p className="text-xs uppercase text-muted-foreground">{applicant.roleTitle}</p>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-[#7F56FF]/40 bg-[#7F56FF15] px-3 py-1 text-sm font-semibold text-[#7F56FF]">
                      {applicant.match}% match
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
                    {applicant.signals.map((signal) => (
                      <span key={signal} className="rounded-full border border-border/60 px-2 py-1">
                        {signal}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">Submitted {applicant.submittedAt}</p>
                  <p className="mt-1 text-xs text-[#7F56FF] opacity-0 transition group-hover:opacity-100">
                    Review application →
                  </p>
                </Link>
              ))}
            </div>
          </div>
          <Button className="bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]">
            Manage all applicants
          </Button>
        </CardContent>
      </Card>
      <Card className="border-border/70 dark:bg-[#0F0A1F]">
        <CardHeader>
          <CardTitle>Pipeline health</CardTitle>
          <CardDescription>
            Snapshot of current applicants moving through evaluations in this hackathon build.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="rounded-md border border-border/70 bg-card/70 p-4">
            <p className="text-sm font-medium text-foreground">Critical thinking test</p>
            <p className="text-xs text-muted-foreground">14 of 20 candidates completed (70%).</p>
          </div>
          <div className="rounded-md border border-border/70 bg-card/70 p-4">
            <p className="text-sm font-medium text-foreground">Video introductions</p>
            <p className="text-xs text-muted-foreground">9 recordings queued for review.</p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
