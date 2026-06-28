import { findCourseById } from "@/lib/courses/data";

// Mock API: GET /courses/:id
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const course = await findCourseById(Number(id));

  if (!course) {
    return Response.json({ message: "Course not found" }, { status: 404 });
  }

  return Response.json(course);
}
