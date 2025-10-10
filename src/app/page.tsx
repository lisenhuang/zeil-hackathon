"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";

import { CandidateOverview } from "@/components/dashboard/candidate-overview";
import { RecruiterOverview } from "@/components/dashboard/recruiter-overview";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type UserRole = "candidate" | "recruiter";

type StoredUser = {
  id: string;
  name: string;
  role: UserRole;
  email?: string;
};

const STORAGE_KEY = "zeil_user";

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<StoredUser | null>(null);
  const [ready, setReady] = useState(false);
  const [unreadCount] = useState(() => Math.floor(Math.random() * 6));
  const uploadRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const loadUser = () => {
      const raw = sessionStorage.getItem(STORAGE_KEY);

      if (!raw) {
        router.replace("/login");
        return;
      }

      try {
        const parsed = JSON.parse(raw) as StoredUser;
        if (
          parsed?.id &&
          parsed?.name &&
          (parsed.role === "candidate" || parsed.role === "recruiter")
        ) {
          setUser(parsed);
          setReady(true);
        } else {
          router.replace("/login");
        }
      } catch {
        router.replace("/login");
      }
    };

    loadUser();
  }, [router]);

  const handleRoleSwitch = (nextRole: UserRole) => {
    setUser((current) => {
      if (!current || current.role === nextRole) {
        return current;
      }
      const updated = { ...current, role: nextRole };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const triggerCareerUpload = () => {
    uploadRef.current?.click();
  };

  const handleCareerUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files?.length) return;
    const file = event.target.files[0];
    window.alert(
      `Uploaded ${file.name}. Recruiters will review your profile once the integrated API is live.`
    );
  };

  const handleLogout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setUser(null);
    router.replace("/login");
  };

  const isRecruiter = useMemo(() => user?.role === "recruiter", [user]);

  if (!ready || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        Loading workspace...
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(127,86,255,0.16),_transparent_65%)] dark:bg-[radial-gradient(circle_at_top,_rgba(127,86,255,0.3),_transparent_65%)]"
      />

      <header className="flex items-center justify-between px-6 py-6 md:px-12">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Zeil Platform</p>
          <h1 className="mt-1 text-2xl font-semibold">
            {isRecruiter ? "Recruiter command center" : "Candidate growth hub"}
          </h1>
        </div>
        <div className="flex flex-col items-end gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Button
              aria-label="Notifications"
              className="relative h-10 w-10 rounded-full border border-[#7F56FF]/25 bg-card text-[#7F56FF] shadow-[0_12px_30px_-20px_rgba(127,86,255,0.9)] hover:border-[#7F56FF]/40 hover:bg-[#7F56FF10]"
              size="icon"
              variant="ghost"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 ? (
                <span className="absolute right-1 top-1 flex min-h-[1.15rem] min-w-[1.15rem] items-center justify-center rounded-full bg-destructive px-1 text-[0.65rem] font-semibold leading-none text-destructive-foreground">
                  {unreadCount}
                </span>
              ) : null}
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  className="rounded-full border border-[#7F56FF]/25 bg-card px-4 py-2 text-sm font-medium text-foreground shadow-[0_12px_30px_-20px_rgba(127,86,255,0.9)] hover:border-[#7F56FF]/40 hover:bg-[#7F56FF10]"
                  variant="ghost"
                >
                  {user.name}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel className="text-xs uppercase text-muted-foreground">
                  Signed in as
                </DropdownMenuLabel>
                <DropdownMenuItem className="text-sm text-foreground">
                  {user.email ?? "zeil-member@example.com"}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="cursor-pointer text-sm text-destructive focus:text-destructive"
                  onSelect={handleLogout}
                >
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <ThemeToggle />
          </div>
          <div className="flex rounded-full border border-border/70 bg-card p-1 text-xs font-medium">
            <Button
              className={`rounded-full px-4 py-1 ${!isRecruiter ? "bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]" : "text-foreground hover:text-white hover:bg-[#7F56FF]/80"}`}
              onClick={() => handleRoleSwitch("candidate")}
              size="sm"
              variant={isRecruiter ? "ghost" : "secondary"}
            >
              Candidate
            </Button>
            <Button
              className={`rounded-full px-4 py-1 ${isRecruiter ? "bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]" : "text-foreground hover:text-white hover:bg-[#7F56FF]/80"}`}
              onClick={() => handleRoleSwitch("recruiter")}
              size="sm"
              variant={isRecruiter ? "secondary" : "ghost"}
            >
              Recruiter
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 pb-16 md:px-12">
        <section>
          <Card className="border-[#7F56FF]/15 dark:bg-[#0F0A1F]">
            <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>
                  {isRecruiter ? "Shape the hiring experience" : "Stand out to hiring teams"}
                </CardTitle>
                <CardDescription>
                  {isRecruiter
                    ? "Create clarity for candidates across transcripts, video introductions, and assessments."
                    : "Complete your profile signals so Zeil recruiters can accelerate interview decisions."}
                </CardDescription>
              </div>
              <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
                <input
                  accept=".pdf,.doc,.docx,.txt"
                  className="hidden"
                  onChange={handleCareerUpload}
                  ref={uploadRef}
                  type="file"
                />
                <Button
                  className="bg-[#7F56FF] text-white hover:bg-[#6C49E4] dark:hover:bg-[#8F78FF]"
                  onClick={() => (isRecruiter ? router.push("/jobs/new") : triggerCareerUpload())}
                >
                  {isRecruiter ? "Post a new role" : "Update career profile"}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3 text-xs uppercase text-muted-foreground">
              <span className="rounded-full border border-[#7F56FF]/30 px-3 py-1 text-xs font-semibold text-[#7F56FF]">
                {isRecruiter ? "Recruiter" : "Candidate"} view
              </span>
              <span className="rounded-full border border-border/60 px-3 py-1">Zeil Hackathon build</span>
            </CardContent>
          </Card>
        </section>

        {isRecruiter ? <RecruiterOverview /> : <CandidateOverview />}
      </main>

      <footer className="px-6 pb-10 text-xs text-muted-foreground md:px-12">
        This workspace is evolving during the Zeil Hackathon to streamline hiring decisions.
      </footer>
    </div>
  );
}
