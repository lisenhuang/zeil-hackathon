import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
        Welcome to
      </p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        Zeil Hackathon
      </h1>
      <p className="max-w-lg text-balance text-muted-foreground">
        Build, iterate, and ship ideas quickly with a TypeScript powered Next.js
        stack enhanced by shadcn/ui components.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button size="lg">Explore Components</Button>
        <Button size="lg" variant="secondary">
          Start Building
        </Button>
      </div>
    </main>
  );
}
