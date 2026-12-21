"use client";
export default function CatalogError() {
  return (
    <section role="alert">
      <h2>Не удалось загрузить курсы</h2>
      <p>Проверьте, что локальный API-стенд запущен, и повторите попытку.</p>
      <button type="button" onClick={() => window.location.reload()}>
        Повторить
      </button>
    </section>
  );
}
