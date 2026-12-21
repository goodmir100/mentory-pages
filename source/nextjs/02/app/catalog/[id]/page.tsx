import { notFound } from "next/navigation";
import courses from "../../../courses.json";
async function loadCourse(id: string, simulateError: boolean) {
  await new Promise((resolve) => setTimeout(resolve, 800));
  if (simulateError) throw new Error("Искусственная ошибка загрузки");
  return courses.find((course) => course.id === id);
}

export default async function CoursePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;
  const course = await loadCourse(id, error === "1");
  if (!course) notFound();
  return (
    <section>
      <h3>{course.title}</h3>
      <p>Категория: {course.category}</p>
      <p>Мест: {course.seats}</p>
      <p>Версия: {course.version}</p>
    </section>
  );
}
