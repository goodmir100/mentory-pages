import Link from "next/link";
export default function NotFound() {
  return (
    <section>
      <h3>Курс не найден</h3>
      <p>
        Проверьте адрес или вернитесь в <Link href="/catalog">каталог</Link>.
      </p>
    </section>
  );
}
