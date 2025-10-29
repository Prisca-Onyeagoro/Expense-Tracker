"use client";

import React, { useActionState, useEffect, useState } from "react";
import CreateExpenses from "./Server/FormHandler";
import Expensedetails from "./Expensedetails";
import Modal from "./Modal";
import { useExpense } from "../CONTEXT/expense_context";

const UserForm = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [state, formAction] = useActionState(CreateExpenses, {});

  const { expenses, addExpense } = useExpense();

  useEffect(() => {
    if (state.error) {
      setIsModalOpen(true);
    } else if (state.message) {
      setIsModalOpen(false);
    }
    if (state.message) {
      addExpense(state.message);
    }
  }, [state]);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Track Your Expenses
        </h1>

        <button
          onClick={openModal}
          className="rounded-md bg-gray-700 px-2.5 py-1.5 text-sm font-semibold text-white hover:bg-blue-700 shadow-lg w-full"
        >
          + Add Transactions
        </button>
        <Modal
          formAction={formAction}
          closeModal={closeModal}
          isModalOpen={isModalOpen}
          state={state}
        />
      </div>
      <div>
        {expenses.map((expenses, i) => (
          <Expensedetails expenses={expenses} key={i} />
        ))}
      </div>
    </div>
  );
};

export default UserForm;
