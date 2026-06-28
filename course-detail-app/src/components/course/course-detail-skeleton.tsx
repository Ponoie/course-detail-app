import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

// Skeleton mirroring CourseDetail's layout while data is loading.
export function CourseDetailSkeleton() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <Card className="overflow-hidden pt-0">
        <Skeleton className="aspect-video w-full rounded-none" />

        <CardHeader>
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-7 w-3/4" />
          <div className="mt-2 flex items-center gap-3">
            <Skeleton className="size-9 rounded-full" />
            <div className="space-y-1">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-4 w-28" />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>

          <Separator className="my-6" />

          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-7 w-24" />
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
