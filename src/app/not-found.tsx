import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-4 py-12 sm:px-8">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Page not found</h1>
      <p className="max-w-prose text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
        The page you are looking for does not exist. Check the address, or go back to the home page.
      </p>
      <div>
        <Link href="/" className={cn(buttonVariants({ size: "lg" }), "h-11 sm:h-9")}>
          Back to home
        </Link>
      </div>
    </main>
  );
}
