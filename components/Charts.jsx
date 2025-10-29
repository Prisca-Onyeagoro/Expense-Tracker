import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const Charts = ({ expenses, chartData, totalExpenses }) => {
  // Colors for different categories
  const COLORS = {
    Food: "#10b981",
    Transport: "#3b82f6",
    Luxury: "#a855f7",
    Rent: "#f59e0b",
    Other: "#ef4444",
  };
  return (
    <div>
      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) =>
                `${name}: ${(percent * 100).toFixed(0)}%`
              }
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[entry.name] || "#6366f1"}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => `$${value.toFixed(2)}`}
              contentStyle={{
                backgroundColor: "#1f2937",
                border: "none",
                borderRadius: "8px",
                color: "#FFFFFF",
              }}
              className="text-white"
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              iconType="line"
              formatter={(value) => (
                <span style={{ color: "#e5e7eb" }}>{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <div className="text-center text-gray-400 py-12">
          <p>No expense data to display</p>
        </div>
      )}
      {/* Category Breakdown Table */}
      <div className="mt-6 overflow-x-auto px-32">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="pb-3 text-gray-400 font-semibold">Category</th>
              <th className="pb-3 text-gray-400 font-semibold text-right">
                Amount
              </th>
              <th className="pb-3 text-gray-400 font-semibold text-right">
                Percentage
              </th>
            </tr>
          </thead>
          <tbody>
            {chartData.map((item) => (
              <tr key={item.name} className="border-b border-gray-700">
                <td className="py-3 text-white flex items-center">
                  <div
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: COLORS[item.name] }}
                  />
                  {item.name}
                </td>
                <td className="py-3 text-white text-right">
                  ${item.value.toFixed(2)}
                </td>
                <td className="py-3 text-white text-right">
                  {((item.value / totalExpenses) * 100).toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Charts;
