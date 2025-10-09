import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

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
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Immediate actions</p>
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              <li>Approve academic verification for three shortlisted candidates.</li>
              <li>Request video follow-ups from applicants with high skill alignment.</li>
              <li>Share tailored feedback so talent teams can iterate quickly.</li>
            </ul>
          </div>
          <Button className="bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]">
            Review applicant board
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
