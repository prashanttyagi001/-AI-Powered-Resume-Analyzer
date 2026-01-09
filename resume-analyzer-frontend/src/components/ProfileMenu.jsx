// src/components/ProfileMenu.jsx
import React, { useState } from "react";
import { User, Edit2, LogOut } from "react-feather";
import { motion } from "framer-motion";

export default function ProfileMenu({ user, onLogout, onEdit }) {
  const [open, setOpen] = useState(false);
  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "GU";

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-500/20 grid place-items-center text-indigo-700 dark:text-indigo-300 text-xs font-semibold"
      >
        {user?.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-full h-full rounded-full object-cover"
          />
        ) : (
          initials
        )}
      </button>

      {open && (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-lg rounded-lg p-2 z-50"
        >
          <div className="px-2 py-1 mb-1 text-xs text-slate-500 dark:text-slate-400">
            Signed in as
            <div className="font-medium text-slate-800 dark:text-slate-100 truncate">
              {user?.email || "guest@example.com"}
            </div>
          </div>
          <button
            onClick={() => {
              setOpen(false);
              onEdit && onEdit();
            }}
            className="flex items-center gap-2 w-full p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded text-sm"
          >
            <Edit2 size={14} /> Edit Profile
          </button>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 w-full p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded text-sm text-red-600"
          >
            <LogOut size={14} /> Logout
          </button>
        </motion.div>
      )}
    </div>
  );
}
