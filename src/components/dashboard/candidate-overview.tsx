import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function CandidateOverview() {
  return (
    <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <Card className="border-[#7F56FF]/20 shadow-[0_20px_55px_-30px_rgba(127,86,255,0.8)] dark:bg-[#0F0A1F]">
        <CardHeader>
          <CardTitle>Candidate workspace</CardTitle>
          <CardDescription>
            Review featured roles curated for your skills and submit quick introductions to hiring teams.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="rounded-lg border border-dashed border-[#7F56FF]/30 bg-[#7F56FF0F] p-5">
            <p className="text-sm font-medium text-foreground">Featured role</p>
            <p className="mt-1 text-base font-semibold text-foreground">
              Frontend Engineer – Zeil Launchpad
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Collaborate with product mentors to ship immersive candidate experiences. Pitch your approach in a two-minute video.
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Recommended next steps</p>
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              <li>Complete the critical thinking test to strengthen your profile.</li>
              <li>Record a tailored video introduction for your top role.</li>
              <li>Track recruiter feedback once interviews are scheduled.</li>
            </ul>
          </div>
          <Button className="bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]">
            Browse all roles
          </Button>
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
