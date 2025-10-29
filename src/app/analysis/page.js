// Analysispage.jsx
"use client";
import React from "react";

import { TrendingUp, DollarSign, Calendar } from "lucide-react";
import { useExpense } from "../../../CONTEXT/expense_context";
import Charts from "../../../components/Charts";

const Analysispage = () => {
  // Get expenses from context
  const { expenses } = useExpense();
  console.log("from context:", expenses);

  const getTotalByCategory = () => {
    const total = {};

    expenses.forEach((expense) => {
      const category = expense.category;
      const amount = parseFloat(expense.Price) || 0;

      total[category] = (total[category] || 0) + amount;
    });

    return Object.keys(total).map((category) => ({
      name: category,
      value: total[category],
      amount: total[category],
    }));
  };

  const chartData = getTotalByCategory();

  const totalExpenses = expenses.reduce(
    (sum, exp) => sum + (parseFloat(exp.Price) || 0),
    0
  );

  const averageExpense =
    expenses.length > 0 ? totalExpenses / expenses.length : 0;

  const highestExp = Math.max(...chartData.map((item) => item.value), 0);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="max-w-7xl  mx-auto mt-7">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-4">Spend Track</h1>
            <p className="text-gray-400 text-lg">
              Visualize your spending patterns
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 p-7 lg:w-7xl">
            {/* Total Expenses Card */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-center justify-between mb-2">
                <DollarSign className="w-8 h-8" />
                <TrendingUp className="w-6 h-6 opacity-50" />
              </div>
              <p className="text-sm uppercase tracking-wide opacity-90 mb-1">
                Total Expenses
              </p>
              <h2 className="text-4xl font-bold">
                ${totalExpenses.toFixed(2)}
              </h2>
            </div>
          </div>
          <div className="p-7">
            <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-6  text-white shadow-xl">
              <div className="flex items-center justify-between mb-2">
                <Calendar className="w-8 h-8" />
              </div>
              <p className="text-sm uppercase tracking-wide opacity-90 mb-1">
                Transactions
              </p>
              <h2 className="text-4xl font-bold">{expenses.length}</h2>
            </div>
          </div>

          <div className="p-7">
            <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-center justify-between mb-2">
                <DollarSign className="w-8 h-8" />
              </div>
              <p className="text-sm uppercase tracking-wide opacity-90 mb-1">
                Average Per Transaction
              </p>
              <h2 className="text-4xl font-bold">
                ${averageExpense.toFixed(2)}
              </h2>
            </div>
          </div>
        </div>

        <Charts
          expenses={expenses}
          chartData={chartData}
          totalExpenses={totalExpenses}
        />
      </div>
    </>
  );
};

export default Analysispage;
