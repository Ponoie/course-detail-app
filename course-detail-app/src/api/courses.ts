import "server-only";

import { cache } from "react";

import { findCourseById } from "@/lib/courses/data";
import type { Course } from "@/types/course";

// Fetch course data by ID with caching
export const getCourse = cache(async (id: number): Promise<Course | null> => {
  if (!Number.isInteger(id) || id <= 0) return null;
  return findCourseById(id);
});
