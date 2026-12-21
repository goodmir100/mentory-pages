import Link from "next/link";
import { getCourses } from "../../lib/courses";
type SearchParams = Record<string, string | string[] | undefined>;
export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const courses = await getCourses();
  const values = await searchParams;
  const query = new URLSearchParams();
  Object.entries(values).forEach(([key, value]) => {
    if (Array.isArray(value)) value.forEach((item) => query.append(key, item));
    else if (value !== undefined) query.append(key, value);
  });
  const category = query.get("category") ?? "";
  const filtered = category
    ? courses.filter((course) => course.category === category)
    : courses;
  const categories = Array.from(
    new Set(courses.map((course) => course.category)),
  );
  const catalogHref = (value?: string) => {
    const next = new URLSearchParams(query);
    if (value) next.set("category", value);
    else next.delete("category");
    const suffix = next.toString();
    return suffix ? `/catalog?${suffix}` : "/catalog";
  };

  return (
    <section>
      <nav aria-label="Категории">
        <Link href={catalogHref()}>Все категории</Link>
        {categories.map((item) => (
          <Link
            key={item}
            href={catalogHref(item)}
            aria-current={category === item ? "page" : undefined}
          >
            {" "}
            {item}
          </Link>
        ))}
      </nav>
      {filtered.length === 0 && <p>В этой категории нет курсов.</p>}
      <ul>
        {filtered.map((course) => (
          <li key={course.id}>
            <Link href={`/catalog/${course.id}`}>{course.title}</Link> —{" "}
            {course.category}
          </li>
        ))}
      </ul>
    </section>
  );
}
