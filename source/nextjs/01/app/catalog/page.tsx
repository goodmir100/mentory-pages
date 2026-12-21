import courses from "../../courses.json";

export default function CatalogPage() {
    return (
        <ul>{courses.map((course) => <li key={course.id}>{course.title} — {course.category}, мест: {course.seats}</li>)}</ul>
    )
}