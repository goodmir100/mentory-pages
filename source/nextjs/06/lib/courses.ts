type Course = {
  id: string;
  title: string;
  category: "frontend" | "fullstack" | "quality";
  seats: number;
  version: number;
};
function isCourse(value: unknown): value is Course {
  if (typeof value !== "object" || value === null) return false;
  const course = value as Record<string, unknown>;
  return (
    typeof course.id === "string" &&
    typeof course.title === "string" &&
    (course.category === "frontend" ||
      course.category === "fullstack" ||
      course.category === "quality") &&
    typeof course.seats === "number" &&
    Number.isInteger(course.seats) &&
    course.seats >= 0 &&
    typeof course.version === "number" &&
    Number.isInteger(course.version) &&
    course.version >= 1
  );
}
export async function getCourses(): Promise<Course[]> {
  const baseUrl = process.env.COURSE_API_URL;
  if (!baseUrl) throw new Error("COURSE_API_URL is not configured");
  const response = await fetch(new URL("/courses", baseUrl), {
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Course API returned ${response.status}`);
  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(isCourse))
    throw new Error("Invalid course data");
  return data;
}
