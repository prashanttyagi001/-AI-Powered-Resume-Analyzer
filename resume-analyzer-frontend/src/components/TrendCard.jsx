// src/components/TrendCard.jsx
import React from "react";
import { motion } from "framer-motion";

export default function TrendCard({ title, image, url }) {
  const handleClick = () => {
    if (url) window.open(url, "_blank", "noopener");
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileHover={{ scale: 1.02, y: -2 }}
      className="w-full text-left p-3 rounded-xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm"
    >
      <div className="h-24 w-full bg-gray-100 dark:bg-slate-800 rounded-lg overflow-hidden">
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      <div className="mt-2 text-xs font-medium text-slate-800 dark:text-slate-100">
        {title}
      </div>
      <div className="text-[11px] text-indigo-500 mt-1">View official news ↗</div>
    </motion.button>
  );
}
