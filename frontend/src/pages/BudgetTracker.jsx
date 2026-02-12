import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Trash, Edit } from "lucide-react";

export default function BudgetTracker() {
  // Load saved budget items
  const stored = JSON.parse(localStorage.getItem("budget"));
  const [items, setItems] = useState(Array.isArray(stored) ? stored : []);

  // Manual expense input
  const [expName, setExpName] = useState("");
  const [amount, setAmount] = useState("");

  // Load total budget from itinerary
  const totalBudget = JSON.parse(localStorage.getItem("totalBudget")) || 0;

  // Add expense
  const addExpense = (e) => {
    e.preventDefault();
    if (!expName.trim() || !amount || isNaN(amount)) return;

    const newItem = {
      id: Date.now(),
      name: expName,
      amount: Number(amount),
    };

    const updated = [...items, newItem];
    setItems(updated);
    localStorage.setItem("budget", JSON.stringify(updated));

    setExpName("");
    setAmount("");
  };

  // Edit expense
  const editItem = (id) => {
    const newAmount = prompt("Enter updated amount:");
    if (!newAmount || isNaN(newAmount)) return;

    const updated = items.map((i) =>
      i.id === id ? { ...i, amount: Number(newAmount) } : i
    );

    setItems(updated);
    localStorage.setItem("budget", JSON.stringify(updated));
  };

  // Delete expense
  const deleteItem = (id) => {
    const updated = items.filter((i) => i.id !== id);
    setItems(updated);
    localStorage.setItem("budget", JSON.stringify(updated));
  };

  // Calculate totals
  const totalSpent = items.reduce((sum, i) => sum + i.amount, 0);
  const remaining = totalBudget > 0 ? totalBudget - totalSpent : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-black text-white">
      <Navbar />

      <div className="pt-28 px-8 max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Budget Tracker</h2>

        <div className="bg-white/10 border border-white/20 p-6 rounded-xl mb-10">
          <h3 className="text-2xl font-bold mb-4">Trip Budget Summary</h3>

          <p className="text-lg mb-2">
            Total Budget:{" "}
            <span className="text-blue-300 font-semibold">₹{totalBudget}</span>
          </p>

          <p className="text-lg mb-2">
            Total Spent:{" "}
            <span className="text-yellow-300 font-semibold">₹{totalSpent}</span>
          </p>

          {totalBudget ? (
            <p className="text-lg">
              Remaining Amount:{" "}
              <span className="text-green-300 font-semibold">₹{remaining}</span>
            </p>
          ) : (
            <p className="text-sm text-white/60">
              (Total budget will appear after generating itinerary)
            </p>
          )}

          {totalBudget > 0 && (
            <div className="w-full bg-white/20 h-3 rounded mt-4">
              <div
                className="bg-green-500 h-3 rounded"
                style={{
                  width: `${Math.min(100, (totalSpent / totalBudget) * 100)}%`,
                }}
              ></div>
            </div>
          )}
        </div>

        {/* Add Expense */}
        <form
          onSubmit={addExpense}
          className="bg-white/10 border border-white/20 p-5 rounded-xl mb-10"
        >
          <h3 className="text-xl font-semibold mb-4">Add Expense</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Expense Name"
              value={expName}
              onChange={(e) => setExpName(e.target.value)}
              className="p-2 rounded bg-black/30 border border-white/20"
            />

            <input
              type="number"
              placeholder="Amount (₹)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="p-2 rounded bg-black/30 border border-white/20"
            />
          </div>

          <button
            type="submit"
            className="mt-4 px-4 py-2 bg-green-600 rounded-lg text-white font-semibold"
          >
            Add
          </button>
        </form>

        {/* Expense List */}
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white/10 border border-white/20 rounded-xl p-4 mb-4 flex justify-between"
          >
            <div>
              <h3 className="text-xl font-semibold">{item.name}</h3>
              <p className="text-green-300 font-bold">₹{item.amount}</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => editItem(item.id)}
                className="p-2 bg-blue-600 rounded"
              >
                <Edit size={18} />
              </button>

              <button
                onClick={() => deleteItem(item.id)}
                className="p-2 bg-red-600 rounded"
              >
                <Trash size={18} />
              </button>
            </div>
          </div>
        ))}

        {items.length === 0 && (
          <p className="text-center mt-20 text-white/60">
            No expenses added yet.
          </p>
        )}
      </div>
    </div>
  );
}
