"use client";

import { useState } from "react";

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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

const applicant = {
  fullName: "Alex Johnson",
  applicationId: "ZH-APP-4821",
  email: "alex.johnson@example.com",
  program: "Master of Computer Science",
  institution: "Zeil University of Technology",
  expectedGraduation: "June 2026",
  gpa: "3.87 / 4.0",
};

const coursework = [
  { code: "CS 520", title: "Advanced Algorithms", credits: 4, grade: "A" },
  { code: "CS 515", title: "Distributed Systems", credits: 3, grade: "A-" },
  { code: "CS 548", title: "Applied Machine Learning", credits: 3, grade: "A" },
  { code: "CS 560", title: "Secure Software Engineering", credits: 3, grade: "B+" },
];

export default function ApplicationVerificationPage() {
  const [reviewerName, setReviewerName] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [decision, setDecision] = useState<"confirm" | "reject">("confirm");
  const [rejectionReason, setRejectionReason] = useState("");
  const [statusVariant, setStatusVariant] = useState<"success" | "warning">("success");

  const handleSubmit = () => {
    const trimmedName = reviewerName.trim();
    const trimmedReason = rejectionReason.trim();

    if (!trimmedName) {
      setErrorMessage("Please enter your full name before submitting.");
      setStatusMessage(null);
      return;
    }

    if (decision === "reject" && !trimmedReason) {
      setErrorMessage("Please provide a reason when rejecting the transcript.");
      setStatusMessage(null);
      return;
    }

    setErrorMessage(null);
    if (decision === "confirm") {
      setStatusVariant("success");
      setStatusMessage(
        `Thank you, ${trimmedName}. The transcript has been marked as verified.`
      );
    } else {
      setStatusVariant("warning");
      setStatusMessage(
        `Review logged by ${trimmedName}. The transcript was rejected with the note: "${trimmedReason}".`
      );
    }

    setReviewerName("");
    setRejectionReason("");
    setDecision("confirm");
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(127,86,255,0.18),_transparent_65%)] dark:bg-[radial-gradient(circle_at_top,_rgba(127,86,255,0.32),_transparent_65%)]"
      />

      <header className="flex items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-3">
          <LogoHomeLink />
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
              Zeil Hackathon
            </p>
            <h1 className="mt-1 text-2xl font-semibold">Transcript Verification</h1>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 pb-16 md:px-12">
        <section className="space-y-5">
          <p className="max-w-2xl text-sm text-muted-foreground">
            This secure page was shared with the registrar&apos;s office to confirm the
            accuracy of the applicant&apos;s academic record. Please review the transcript
            details and submit a confirmation or rejection with your name below.
          </p>

          <Card className="border-[#7F56FF]/15 shadow-[0_15px_45px_-25px_rgba(127,86,255,0.65)] dark:bg-[#0F0A1F]">
            <CardHeader>
              <CardTitle>Applicant Information</CardTitle>
              <CardDescription>
                Provided by the applicant as part of the Zeil hiring platform screening.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs uppercase text-muted-foreground">Full name</p>
                <p className="text-base font-medium text-foreground">{applicant.fullName}</p>
              </div>
              <div>
                <p className="text-xs uppercase text-muted-foreground">Application ID</p>
                <p className="text-base font-medium text-foreground">
                  {applicant.applicationId}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase text-muted-foreground">Email</p>
                <p className="text-base font-medium text-foreground">{applicant.email}</p>
              </div>
              <div>
                <p className="text-xs uppercase text-muted-foreground">Academic program</p>
                <p className="text-base font-medium text-foreground">{applicant.program}</p>
              </div>
              <div>
                <p className="text-xs uppercase text-muted-foreground">Institution</p>
                <p className="text-base font-medium text-foreground">{applicant.institution}</p>
              </div>
              <div>
                <p className="text-xs uppercase text-muted-foreground">Expected graduation</p>
                <p className="text-base font-medium text-foreground">
                  {applicant.expectedGraduation}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase text-muted-foreground">Cumulative GPA</p>
                <p className="text-base font-medium text-foreground">{applicant.gpa}</p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-5">
          <Card className="border-[#7F56FF]/15 dark:bg-[#100D1F]">
            <CardHeader>
              <CardTitle>Transcript Preview</CardTitle>
              <CardDescription>
                Course-level results submitted by the applicant, awaiting institutional confirmation.
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <table className="w-full min-w-[480px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border/60 text-left text-xs uppercase text-muted-foreground">
                    <th className="py-3 pr-4 font-medium">Course code</th>
                    <th className="py-3 pr-4 font-medium">Course title</th>
                    <th className="py-3 pr-4 font-medium">Credits</th>
                    <th className="py-3 font-medium">Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {coursework.map((course) => (
                    <tr
                      className="border-b border-border/40 last:border-0"
                      key={course.code}
                    >
                      <td className="py-3 pr-4 font-medium text-foreground">{course.code}</td>
                      <td className="py-3 pr-4 text-foreground">{course.title}</td>
                      <td className="py-3 pr-4 text-muted-foreground">{course.credits}</td>
                      <td className="py-3 text-muted-foreground">{course.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </section>

        <section>
          <Card className="border-[#7F56FF]/15 dark:bg-[#0F0A1F]">
            <CardHeader>
              <CardTitle>Verification required</CardTitle>
              <CardDescription>
                Please choose to confirm or reject the transcript based on your records.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="reviewer-name">Reviewer full name</Label>
                <Input
                  id="reviewer-name"
                  placeholder="Enter your full name"
                  value={reviewerName}
                  onChange={(event) => setReviewerName(event.target.value)}
                />
              </div>
              <div className="space-y-3">
                <p className="text-sm font-medium text-foreground">Decision</p>
                <RadioGroup
                  className="gap-3"
                  onValueChange={(value) => {
                    setDecision(value as "confirm" | "reject");
                    setErrorMessage(null);
                    setStatusMessage(null);
                    if (value === "confirm") {
                      setRejectionReason("");
                    }
                  }}
                  value={decision}
                >
                  <label
                    className="flex cursor-pointer items-start gap-3 rounded-lg border border-border/80 bg-card/70 p-3 transition hover:border-[#7F56FF]/60 hover:shadow-[0_10px_35px_-22px_rgba(127,86,255,0.9)]"
                    htmlFor="decision-confirm"
                  >
                    <RadioGroupItem id="decision-confirm" value="confirm" />
                    <span className="space-y-1">
                      <span className="block text-sm font-medium">✅ Confirm authenticity</span>
                      <span className="block text-xs text-muted-foreground">
                        The transcript details align with institutional records.
                      </span>
                    </span>
                  </label>
                  <label
                    className="flex cursor-pointer items-start gap-3 rounded-lg border border-border/80 bg-card/70 p-3 transition hover:border-[#7F56FF]/60 hover:shadow-[0_10px_35px_-22px_rgba(127,86,255,0.9)]"
                    htmlFor="decision-reject"
                  >
                    <RadioGroupItem id="decision-reject" value="reject" />
                    <span className="space-y-1">
                      <span className="block text-sm font-medium">❌ Reject transcript</span>
                      <span className="block text-xs text-muted-foreground">
                        Discrepancies exist. Share a reason so we can update the applicant&apos;s record.
                      </span>
                    </span>
                  </label>
                </RadioGroup>
              </div>
              {decision === "reject" ? (
                <div className="space-y-2">
                  <Label htmlFor="rejection-reason">Rejection reason</Label>
                  <Textarea
                    id="rejection-reason"
                    placeholder="Describe the discrepancy or missing documentation"
                    value={rejectionReason}
                    onChange={(event) => setRejectionReason(event.target.value)}
                  />
                </div>
              ) : null}
              <Button
                className="w-full bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]"
                onClick={handleSubmit}
                type="button"
              >
                Submit decision
              </Button>
              {errorMessage ? (
                <p className="text-sm text-destructive">{errorMessage}</p>
              ) : null}
              {statusMessage ? (
                <p
                  className={`text-sm ${
                    statusVariant === "success"
                      ? "text-green-600 dark:text-green-400"
                      : "text-amber-600 dark:text-amber-400"
                  }`}
                >
                  {statusMessage}
                </p>
              ) : null}
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="px-6 pb-10 text-xs text-muted-foreground md:px-12">
        This verification workflow is part of the Zeil Hackathon prototype. Contact
        support@zeil.com if any detail appears inaccurate.
      </footer>
    </div>
  );
}
