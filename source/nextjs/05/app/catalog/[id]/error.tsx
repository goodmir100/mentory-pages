"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
export default function CourseError({ reset }: { reset: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const hasError = useSearchParams().get("error") === "1";
  const [retrying, setRetrying] = useState(false);
  useEffect(() => {
    if (retrying && !hasError) {
      router.refresh();
      reset();
    }
  }, [retrying, hasError, router, reset]);
  return (
    <section role="alert">
      <h3>Не удалось загрузить курс</h3>
      <p>Можно отключить искусственную ошибку и повторить попытку.</p>
      <button
        onClick={() => {
          setRetrying(true);
          router.replace(pathname);
        }}
      >
        Повторить
      </button>
    </section>
  );
}
