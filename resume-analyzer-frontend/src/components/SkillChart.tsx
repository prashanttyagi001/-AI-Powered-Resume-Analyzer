// src/components/SkillChart.tsx
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { skillsData } from "../data/skillData";

export default function SkillChart() {
  return (
    <div className="w-full h-80 bg-white dark:bg-slate-900 rounded-xl shadow-md p-6">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={skillsData}>
          <XAxis dataKey="skill" stroke="#64748B" />
          <YAxis stroke="#64748B" />
          <Tooltip />
          <Bar dataKey="demand" fill="#6366F1" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
