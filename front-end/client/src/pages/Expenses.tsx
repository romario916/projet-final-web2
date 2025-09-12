import React, { useState } from "react";
import { Typography } from "@mui/material";
import ExpenseList from "../components/Expenses/ExpenseList";
import ExpenseForm from "../components/Expenses/ExpenseForm";
import axios from "axios";
import { Expense } from "../types";
import styles from "./Expenses.module.css";

const Expenses: React.FC = () => {
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>(
    undefined
  );
  const [refresh, setRefresh] = useState<boolean>(false);

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
  };

  const handleDelete = async (id: number) => {
    await axios.delete(`http://localhost:5000/api/expenses/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    setRefresh(!refresh);
  };

  const handleSuccess = () => {
    setEditingExpense(undefined);
    setRefresh(!refresh);
  };

  return (
    <div className={styles.container}>
      <Typography variant="h4">Gestion des Dépenses</Typography>
      <ExpenseForm expense={editingExpense} onSuccess={handleSuccess} />
      <ExpenseList onEdit={handleEdit} onDelete={handleDelete} key={refresh} />
    </div>
  );
};

export default Expenses;
