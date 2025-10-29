import React from "react";

const Expensedetails = ({ expenses }) => {
  return (
    <div>
      <div className=" bg-gray-900/50 p-4 space-y-3.5 my-4 rounded-full text-white  font-bold">
        <div className="flex flex-row justify-around">
          <div>
            <p className="text-red-700">Date: {expenses.date}</p>
            <p className="text-red-700">Time: {expenses.time}</p>
          </div>
          <div>
            <p>{expenses.category}</p>
            <p>${expenses.Price}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Expensedetails;
