import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

// UI shown when a course does not exist (rendered by not-found.tsx).
export function CourseNotFound() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 py-24 text-center">
      <p className="text-6xl font-bold text-muted-foreground">404</p>
      <h1 className="text-2xl font-semibold">Course not found</h1>
      <p className="text-muted-foreground">
        The course you are looking for doesn&apos;t exist or has been removed.
      </p>
      <Link href="/courses/1" className={buttonVariants()}>
        Browse a course
      </Link>
    </main>
  );
}
