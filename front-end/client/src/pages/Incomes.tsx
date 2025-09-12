import React, { useState } from "react";
import { Typography } from "@mui/material";
import IncomeList from "../components/Incomes/IncomeList";
import IncomeForm from "../components/Incomes/IncomeForm";
import axios from "axios";
import { Income } from "../types";
import styles from "./Incomes.module.css";

const Incomes: React.FC = () => {
  const [editingIncome, setEditingIncome] = useState<Income | undefined>(
    undefined
  );
  const [refresh, setRefresh] = useState<boolean>(false);

  const handleEdit = (income: Income) => {
    setEditingIncome(income);
  };

  const handleDelete = async (id: number) => {
    await axios.delete(`http://localhost:5000/api/incomes/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    setRefresh(!refresh);
  };

  const handleSuccess = () => {
    setEditingIncome(undefined);
    setRefresh(!refresh);
  };

  return (
    <div className={styles.container}>
      <Typography variant="h4">Gestion des Revenus</Typography>
      <IncomeForm income={editingIncome} onSuccess={handleSuccess} />
      <IncomeList onEdit={handleEdit} onDelete={handleDelete} key={refresh} />
    </div>
  );
};

export default Incomes;
