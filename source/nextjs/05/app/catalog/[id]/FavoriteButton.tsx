"use client";

import { useState } from "react";

export default function FavoriteButton({ id, title }: { id: string; title: string }) {
    const [favorite, setFavorite] = useState(false);
    return (
        <button type="button" data-course-id={id} aria-pressed={favorite} onClick={() => setFavorite((value) => !value)}>
            {favorite ? `Убрать ${title} из избранного` : `Добавить ${title} в избранное`}
            </button>
    )
}