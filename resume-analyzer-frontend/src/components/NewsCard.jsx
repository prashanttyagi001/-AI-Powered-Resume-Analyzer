// src/components/NewsCard.jsx
import React from "react";

export default function NewsCard({ title, image, description, link }) {
  return (
    <article
      className="rounded-xl overflow-hidden shadow hover:shadow-lg bg-white dark:bg-slate-800 dark:text-white cursor-pointer transition-transform hover:-translate-y-1"
      onClick={() => link && window.open(link, "_blank")}
    >
      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-40 object-cover"
        />
      )}

      <div className="p-4">
        <h3 className="font-semibold text-slate-800 dark:text-white text-sm sm:text-base">
          {title}
        </h3>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 line-clamp-3">
          {description}
        </p>

        <button className="mt-3 text-indigo-600 dark:text-indigo-400 text-xs font-semibold hover:underline">
          Read More →
        </button>
      </div>
    </article>
  );
}
