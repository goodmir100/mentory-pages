import Link from "next/link";
import courses from "../../courses.json";
export default function CatalogPage() {
  return (
    <>
      <p>
        Выберите курс. Ссылка рядом включает демонстрационную ошибку загрузчика.
      </p>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <Link href={`/catalog/${course.id}`} prefetch={false}>
              {course.title}
            </Link>{" "}
            — {course.category}, мест: {course.seats}{" "}
            <Link href={`/catalog/${course.id}?error=1`} prefetch={false}>
              Проверить ошибку
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
