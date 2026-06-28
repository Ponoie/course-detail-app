import { notFound } from "next/navigation";
import Image from "next/image";

import { getCourse } from "@/api/courses";
import { getInstructorName } from "@/lib/courses/data";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export {
  generateStaticParams,
  generateMetadata,
} from "@/lib/courses/course-metadata";

// Regenerate cached HTML in the background at most once per hour.
export const revalidate = 3600;

// Pre-render popular courses at build; generate the long tail on first request.
export const dynamicParams = true;

type PageProps = {
  params: Promise<{ id: string }>;
};

const priceFormatter = new Intl.NumberFormat("th-TH", {
  style: "currency",
  currency: "THB",
  maximumFractionDigits: 0,
});

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const CoursePage = async ({ params }: PageProps) => {
  const { id } = await params;
  const course = await getCourse(Number(id));

  if (!course) notFound();

  const instructor = getInstructorName(course.instructorId);

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <Card className="overflow-hidden pt-0">
        <div className="relative aspect-video w-full">
          <Image
            src={`https://picsum.photos/seed/${course.id}/800/450`}
            alt={`Cover image for ${course.title}`}
            width={800}
            height={450}
            priority
            className="h-full w-full object-cover"
          />
        </div>

        <CardHeader>
          <Badge variant="secondary" className="w-fit">
            Course #{course.id}
          </Badge>
          <CardTitle className="text-2xl leading-snug">
            {course.title}
          </CardTitle>
          <div className="mt-2 flex items-center gap-3">
            <Avatar className="size-9">
              <AvatarFallback>{initials(instructor)}</AvatarFallback>
            </Avatar>
            <div className="text-sm">
              <p className="text-muted-foreground">Instructor</p>
              <p className="font-medium">{instructor}</p>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <p className="leading-relaxed text-muted-foreground">
            {course.description}
          </p>

          <Separator className="my-6" />

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Price</span>
            <span className="text-2xl font-semibold">
              {priceFormatter.format(course.price)}
            </span>
          </div>
        </CardContent>
      </Card>
    </main>
  );
};

export default CoursePage;
