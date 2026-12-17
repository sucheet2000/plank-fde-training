import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <span className="text-base font-semibold">WorkBot</span>
          <nav>
            <Link
              href="/settings"
              className={cn(buttonVariants({ variant: "ghost" }), "h-11 sm:h-8")}
            >
              Settings
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-4 py-12 sm:px-8">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">WorkBot</h1>
        <p className="max-w-prose text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          WorkBot is an enterprise AI workflow platform. It takes the repetitive work between your
          team&apos;s tools, like routing requests, drafting replies and chasing approvals, and runs
          it with AI that follows your company&apos;s rules and keeps a record of every step.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/settings" className={cn(buttonVariants({ size: "lg" }), "h-11 sm:h-9")}>
            View settings
          </Link>
          <a
            href="/api/health"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 sm:h-9")}
          >
            Check health
          </a>
        </div>
      </main>
    </div>
  );
}
