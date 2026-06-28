import type { Course } from "@/types/course";

// Mock dataset
const COURSES: Course[] = [
  {
    id: 1,
    title: "Calculus 2",
    description:
      "Techniques of integration, sequences and series, polar coordinates, and an introduction to multivariable calculus.",
    instructorId: 1,
    price: 1290,
  },
  {
    id: 2,
    title: "Linear Algebra",
    description:
      "Vectors, matrices, determinants, eigenvalues, and linear transformations with applications in engineering and data science.",
    instructorId: 2,
    price: 990,
  },
  {
    id: 3,
    title: "General Physics 1",
    description:
      "Classical mechanics covering kinematics, Newton's laws, work and energy, momentum, and rotational motion.",
    instructorId: 3,
    price: 890,
  },
  {
    id: 4,
    title: "Organic Chemistry",
    description:
      "Structure, nomenclature, and reactions of organic compounds including alkanes, alkenes, alkynes, and aromatic systems.",
    instructorId: 4,
    price: 1490,
  },
  {
    id: 5,
    title: "Introduction to Programming",
    description:
      "Fundamentals of programming using Python: variables, control flow, functions, and basic data structures.",
    instructorId: 1,
    price: 790,
  },
  {
    id: 6,
    title: "Data Structures & Algorithms",
    description:
      "Arrays, linked lists, trees, graphs, sorting, and searching algorithms with complexity analysis.",
    instructorId: 2,
    price: 1190,
  },
  {
    id: 7,
    title: "Probability & Statistics",
    description:
      "Probability theory, random variables, distributions, hypothesis testing, and regression analysis.",
    instructorId: 3,
    price: 990,
  },
  {
    id: 8,
    title: "Discrete Mathematics",
    description:
      "Logic, set theory, combinatorics, graph theory, and proof techniques essential for computer science.",
    instructorId: 4,
    price: 890,
  },
  {
    id: 9,
    title: "Thermodynamics",
    description:
      "Laws of thermodynamics, heat engines, entropy, and thermodynamic cycles applied to engineering systems.",
    instructorId: 1,
    price: 1090,
  },
  {
    id: 10,
    title: "Electrical Circuits",
    description:
      "DC and AC circuit analysis, Kirchhoff's laws, Thevenin/Norton theorems, and intro to operational amplifiers.",
    instructorId: 2,
    price: 1290,
  },
];

//instructorId
const INSTRUCTORS: Record<number, string> = {
  1: "Prof. James Hartwell",
  2: "Dr. Siriporn Kaewsai",
  3: "Assoc. Prof. Daniel Cruz",
  4: "Dr. Natthida Prom",
};

const FALLBACK_INSTRUCTOR = "SkillLane Instructor";

//Simulate network/DB latency so loading.tsx is observable
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

//Simulate a database query to find a course by its ID
export async function findCourseById(id: number): Promise<Course | null> {
  await sleep(600);
  return COURSES.find((course) => course.id === id) ?? null;
}

//Simulate a database query to find all courses
export function getInstructorName(instructorId: number): string {
  return INSTRUCTORS[instructorId] ?? FALLBACK_INSTRUCTOR;
}

//ids pre-rendered at build time
export function getPopularCourseIds(): number[] {
  return COURSES.map((course) => course.id);
}
