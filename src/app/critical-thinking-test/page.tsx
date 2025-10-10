"use client";

import { useEffect, useMemo, useState } from "react";

import { LogoHomeLink } from "@/components/logo-home-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

type Choice = {
  id: string;
  text: string;
};

type Question = {
  id: string;
  prompt: string;
  choices: Choice[];
};

const QUESTIONS: Question[] = [
  {
    id: "ct-1",
    prompt:
      "Which option best explains why some teams outperform even when individual members have average skill?",
    choices: [
      { id: "a", text: "They hire external consultants for every decision." },
      { id: "b", text: "They follow a strict chain-of-command without exception." },
      { id: "c", text: "They apply shared frameworks to evaluate ideas consistently." },
      { id: "d", text: "They only work on tasks that are already fully defined." },
    ],
  },
  {
    id: "ct-2",
    prompt:
      "A product team notices a spike in user churn after launching a redesign. What is the most critical first step?",
    choices: [
      { id: "a", text: "Ship another redesign as quickly as possible." },
      { id: "b", text: "Revert the release without collecting any data." },
      { id: "c", text: "Investigate qualitative and quantitative feedback to isolate pain points." },
      { id: "d", text: "Pause all updates for six months to regain user trust." },
    ],
  },
  {
    id: "ct-3",
    prompt:
      "You are comparing two datasets from different weeks and the newer one appears cleaner. What should you verify before presenting conclusions?",
    choices: [
      { id: "a", text: "Confirm both datasets use identical collection methods and filters." },
      { id: "b", text: "Ignore the older dataset because it is outdated." },
      { id: "c", text: "Remove any outliers to make the charts look consistent." },
      { id: "d", text: "Present raw numbers without context so stakeholders decide." },
    ],
  },
];

const TEST_DURATION_SECONDS = 30 * 60;

export default function CriticalThinkingTestPage() {
  const [secondsRemaining, setSecondsRemaining] = useState(TEST_DURATION_SECONDS);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const formattedTime = useMemo(() => {
    const minutes = Math.floor(secondsRemaining / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (secondsRemaining % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  }, [secondsRemaining]);

  useEffect(() => {
    if (isSubmitted) {
      return;
    }

    if (secondsRemaining <= 0) {
      setIsSubmitted(true);
      return;
    }

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsRemaining, isSubmitted]);

  const handleSelect = (questionId: string, choiceId: string) => {
    if (isSubmitted) {
      return;
    }

    setResponses((prev) => ({
      ...prev,
      [questionId]: choiceId,
    }));
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const unanswered = QUESTIONS.filter((question) => !responses[question.id]).length;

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
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Zeil Hackathon</p>
            <h1 className="mt-1 text-2xl font-semibold">Critical Thinking Test</h1>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex h-12 min-w-[104px] items-center justify-center rounded-full border border-[#7F56FF]/20 bg-card px-5 text-lg font-semibold shadow-[0_12px_30px_-20px_rgba(127,86,255,0.9)]">
            {formattedTime}
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-6 pb-16 md:px-12">
        <section className="space-y-4">
          <Card className="border-[#7F56FF]/15 dark:bg-[#0F0A1F]">
            <CardHeader>
              <CardTitle>Instructions</CardTitle>
              <CardDescription>
                You have 30 minutes to answer scenario-based questions. Choose the option that best
                reflects sound judgment. Responses are auto-submitted when time expires.
              </CardDescription>
            </CardHeader>
          </Card>
        </section>

        <section className="space-y-6">
          {QUESTIONS.map((question, index) => (
            <Card className="border-border/70 dark:bg-[#0F0A1F]" key={question.id}>
              <CardHeader>
                <CardTitle className="text-base font-semibold">
                  Question {index + 1}
                </CardTitle>
                <CardDescription className="text-sm text-foreground">{question.prompt}</CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  className="space-y-3"
                  onValueChange={(value) => handleSelect(question.id, value)}
                  value={responses[question.id] ?? ""}
                >
                  {question.choices.map((choice) => (
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition ${
                        responses[question.id] === choice.id
                          ? "border-[#7F56FF] bg-[#7F56FF10]"
                          : "border-border/70 bg-card/80 hover:border-[#7F56FF]/60 hover:bg-[#7F56FF08]"
                      }`}
                      htmlFor={`${question.id}-${choice.id}`}
                      key={choice.id}
                    >
                      <RadioGroupItem
                        disabled={isSubmitted}
                        id={`${question.id}-${choice.id}`}
                        value={choice.id}
                      />
                      <div className="space-y-1">
                        <Label className="text-sm font-medium" htmlFor={`${question.id}-${choice.id}`}>
                          {choice.text}
                        </Label>
                      </div>
                    </label>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          ))}
        </section>

        <section>
          <Card className="border-[#7F56FF]/20 dark:bg-[#0F0A1F]">
            <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">
                  {isSubmitted
                    ? "Responses locked. Thank you for completing the test."
                    : `Unanswered questions: ${unanswered}`}
                </p>
                {isSubmitted ? (
                  <p className="text-xs text-muted-foreground">
                    Results will be reviewed by the Zeil talent team during the hackathon demo.
                  </p>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    You can adjust responses until you submit or the timer expires.
                  </p>
                )}
              </div>
              <Button
                className="w-full bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF] md:w-auto"
                disabled={isSubmitted}
                onClick={handleSubmit}
              >
                {isSubmitted ? "Submitted" : "Submit responses"}
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="px-6 pb-10 text-xs text-muted-foreground md:px-12">
        This assessment is part of the Zeil Hackathon recruitment toolkit prototype.
      </footer>
    </div>
  );
}
