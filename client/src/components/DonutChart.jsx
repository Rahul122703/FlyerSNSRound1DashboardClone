import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const DonutChart = () => {
  const charts = [
    {
      percent: 85,
      color: "#F4A940",
      label: "Lorem ipsum",
      value: "223",
    },
    {
      percent: 40,
      color: "#8B1D6D",
      label: "Lorem ipsum",
      value: "33000",
    },
    {
      percent: 65,
      color: "#6B78B6",
      label: "Lorem ipsum",
      value: "700",
    },
  ];

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-700 mb-4">Lorem Ipsum</h2>

      <div className="flex justify-between">
        {charts.map((item, index) => {
          const data = [{ value: item.percent }, { value: 100 - item.percent }];

          return (
            <div key={index} className="flex items-center gap-3">
              <div className="relative w-20 h-20">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data}
                      innerRadius={28}
                      outerRadius={36}
                      startAngle={90}
                      endAngle={-270}
                      dataKey="value"
                    >
                      <Cell fill={item.color} />
                      <Cell fill="#E5E7EB" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>

                <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-gray-700">
                  {item.percent}%
                </div>
              </div>

              <div className="text-xs">
                <p className="text-gray-400">Lorem ipsum</p>
                <p className="font-semibold text-gray-700">{item.value}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DonutChart;
