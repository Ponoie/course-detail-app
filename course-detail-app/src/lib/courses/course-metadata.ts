import type { Metadata } from "next";

import { getCourse } from "@/api/courses";
import { getPopularCourseIds } from "@/lib/courses/data";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return getPopularCourseIds().map((id) => ({ id: String(id) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const course = await getCourse(Number(id));

  if (!course) {
    return {
      title: "Course not found",
      description: "The requested course does not exist.",
      robots: { index: false, follow: false },
    };
  }

  const imageUrl = `https://picsum.photos/seed/${course.id}/800/450`;

  return {
    title: course.title,
    description: course.description,
    openGraph: {
      title: course.title,
      description: course.description,
      images: [imageUrl],
    },
  };
}
