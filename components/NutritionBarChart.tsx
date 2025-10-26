"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const my_data = [
  { day: "S", Calories: 25, Carbohydrate: 0, Protein: 0 },
  { day: "M", Calories: 30, Carbohydrate: 0, Protein: 0 },
  { day: "T", Calories: 10, Carbohydrate: 0, Protein: 0 },
  { day: "W", Calories: 18, Carbohydrate: 0, Protein: 0 },
  { day: "T", Calories: 22, Carbohydrate: 0, Protein: 0 },
  { day: "F", Calories: 0, Carbohydrate: 25, Protein: 0  },
  { day: "S", Calories: 20, Carbohydrate: 0, Protein: 0 },
];

export default function NutritionBarChart() {
  return (
    <div className="w-72 h-48 bg-white rounded-2xl shadow-sm p-4" style={{ height: 200 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={my_data} barGap={6}>
          <XAxis dataKey="day" axisLine={false} tickLine={false} />
          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
          <Tooltip cursor={{ fill: "rgba(0,0,0,0.05)" }} />
          <Legend
            verticalAlign="top"
            align="center"
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: "10px", paddingBottom: "4px" }}
          />
          <Bar dataKey="Calories" fill="#22c55e" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Carbohydrate" fill="#facc15" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Protein" fill="#f87171" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
