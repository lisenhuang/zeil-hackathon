"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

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

type RoleFormState = {
  title: string;
  team: string;
  location: string;
  matchFocus: string;
  description: string;
  requirements: string;
  responsibilities: string;
  aiPrompt: string;
};

const INITIAL_FORM: RoleFormState = {
  title: "",
  team: "",
  location: "",
  matchFocus: "",
  description: "",
  requirements: "",
  responsibilities: "",
  aiPrompt: "",
};

const mockAiDescriptions = [
  {
    description:
      "Lead design system improvements that keep recruiter and candidate experiences aligned while we iterate in the Zeil Hackathon environment.",
    requirements:
      "- 4+ years collaborating with cross-functional product teams\n- Shipped components used by 10+ contributors\n- Comfortable partnering with engineers to drive accessibility\n- Bonus: experience mentoring junior designers",
    responsibilities:
      "- Audit current UI patterns and propose week-over-week enhancements\n- Coach candidates on showcasing portfolio moments that map to Zeil hiring needs\n- Partner with recruiters to translate feedback into system updates",
  },
  {
    description:
      "Shape the product operations layer that helps Zeil recruiters identify high-signal applicants quickly and share insights with hiring partners.",
    requirements:
      "- Data storytelling skills with SQL + dashboards\n- Comfortable running iterative experiments with GTM teams\n- Strong async communication habits\n- Bonus: startup or recruiting marketplace background",
    responsibilities:
      "- Monitor key applicant funnel metrics during the hackathon sprint\n- Capture recruiter feedback and turn it into product requirements\n- Coordinate documentation for follow-up engineering work",
  },
  {
    description:
      "Mentor frontend candidates as they build Zeil Hackathon prototypes, ensuring code quality stays high and UX decisions remain consistent.",
    requirements:
      "- Deep React and TypeScript background\n- Passion for coaching and pair programming\n- Familiarity with design systems and accessibility best practices\n- Bonus: experience shipping recruitment or talent tools",
    responsibilities:
      "- Host daily office hours to unblock candidates\n- Review PRs for technical depth and user empathy\n- Surface patterns that could turn into reusable libraries post-hackathon",
  },
];

export default function NewRolePage() {
  const [form, setForm] = useState<RoleFormState>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleChange = (field: keyof RoleFormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleGenerateAI = () => {
    if (!form.aiPrompt.trim()) {
      setStatusMessage("Add a short prompt to help AI tailor this role description.");
      return;
    }
    setStatusMessage(null);
    setIsGenerating(true);
    const mock = mockAiDescriptions[Math.floor(Math.random() * mockAiDescriptions.length)];

    window.setTimeout(() => {
      setForm((prev) => ({
        ...prev,
        description: mock.description,
        requirements: mock.requirements,
        responsibilities: mock.responsibilities,
      }));
      setIsGenerating(false);
      setStatusMessage("AI suggestions added. Adjust any details before publishing.");
    }, 1000);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage(null);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setStatusMessage(
        "Role published! Candidates will see this in their dashboard once the backend integration is live."
      );
      setForm(INITIAL_FORM);
    }, 1200);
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
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Recruiter tools</p>
            <h1 className="mt-1 text-2xl font-semibold">Create a new role</h1>
          </div>
        </div>
        <ThemeToggle />
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 pb-16 md:px-12">
        <section>
          <Card className="border-[#7F56FF]/20 dark:bg-[#0F0A1F]">
            <CardHeader>
              <CardTitle>Role brief</CardTitle>
              <CardDescription>
                Share the context you want candidates to see. The Zeil platform will surface this in dashboards and application flows.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="title">Role title</Label>
                    <Input
                      id="title"
                      onChange={handleChange("title")}
                      placeholder="e.g. Design Systems Specialist"
                      required
                      value={form.title}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="team">Hiring team or squad</Label>
                    <Input
                      id="team"
                      onChange={handleChange("team")}
                      placeholder="e.g. Platform Experience Guild"
                      required
                      value={form.team}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location / timezone notes</Label>
                    <Input
                      id="location"
                      onChange={handleChange("location")}
                      placeholder="Remote, North America preferred"
                      required
                      value={form.location}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="match-focus">Match focus</Label>
                    <Input
                      id="match-focus"
                      onChange={handleChange("matchFocus")}
                      placeholder="What signals should our algorithm weigh?"
                      value={form.matchFocus}
                    />
                  </div>
                </div>
                <Card className="border-border/70 dark:bg-[#0F0A1F]">
                  <CardHeader>
                    <CardTitle className="text-base">AI assist</CardTitle>
                    <CardDescription>
                      Describe the role in a sentence or two and let AI draft starter content.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Textarea
                      id="aiPrompt"
                      onChange={handleChange("aiPrompt")}
                      placeholder="Example: 'We need someone to mentor frontend candidates during the hackathon sprint.'"
                      value={form.aiPrompt}
                      rows={3}
                    />
                    <Button
                      className="w-full bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]"
                      onClick={handleGenerateAI}
                      type="button"
                      disabled={isGenerating}
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Generating content…
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4" /> Generate with AI
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
                <div className="space-y-2">
                  <Label htmlFor="description">Role summary</Label>
                  <Textarea
                    id="description"
                    onChange={handleChange("description")}
                    placeholder="Explain why this role matters for Zeil and what success looks like."
                    required
                    rows={4}
                    value={form.description}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="responsibilities">Responsibilities</Label>
                  <Textarea
                    id="responsibilities"
                    onChange={handleChange("responsibilities")}
                    placeholder="- Lead system audits\n- Partner with recruiters on feedback loops"
                    required
                    rows={5}
                    value={form.responsibilities}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="requirements">Requirements</Label>
                  <Textarea
                    id="requirements"
                    onChange={handleChange("requirements")}
                    placeholder="- 4+ years shipping design systems\n- Comfortable coaching candidates"
                    required
                    rows={5}
                    value={form.requirements}
                  />
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-muted-foreground">
                    Candidate-facing summaries will show match insights automatically once the backend API is connected.
                  </p>
                  <Button
                    className="w-full bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF] sm:w-auto"
                    disabled={isSubmitting}
                    type="submit"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Publishing…
                      </>
                    ) : (
                      "Publish role"
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </section>
        {statusMessage ? (
          <Card className="border-[#7F56FF]/20 bg-[#7F56FF0A] text-[#4C1D95] dark:bg-[#1E1B4B] dark:text-[#EDE9FE]">
            <CardContent className="py-4 text-sm font-medium">{statusMessage}</CardContent>
          </Card>
        ) : null}
      </main>
      <footer className="px-6 pb-10 text-xs text-muted-foreground md:px-12">
        This recruiter workflow is part of the Zeil Hackathon prototype; data will sync once backend endpoints are integrated.
      </footer>
    </div>
  );
}
