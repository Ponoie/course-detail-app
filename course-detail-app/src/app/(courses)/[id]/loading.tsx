import { CourseDetailSkeleton } from "@/components/course/course-detail-skeleton";

// Next renders this inside an automatic Suspense boundary.
export default function Loading() {
  return <CourseDetailSkeleton />;
}
