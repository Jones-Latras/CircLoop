"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface FoodWasteChartProps {
  data: Array<{ day: string; waste: number }>;
}

export default function FoodWasteChart({ data }: FoodWasteChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#243B33" />
        <XAxis dataKey="day" tick={{ fill: "#C4D0CB", fontSize: 12 }} />
        <YAxis tick={{ fill: "#C4D0CB", fontSize: 12 }} />
        <Tooltip
          contentStyle={{
            background: "#111F1B",
            border: "1px solid #243B33",
            borderRadius: "16px",
            color: "#E8EFEC",
          }}
        />
        <Bar dataKey="waste" fill="#F5A623" radius={[10, 10, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
