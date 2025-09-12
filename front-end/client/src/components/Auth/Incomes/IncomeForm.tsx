import React, { useState } from "react";
import { TextField, Button } from "@mui/material";
import axios, { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { Income } from "../../types";
import styles from "./IncomeForm.module.css";

interface IncomeFormProps {
  income?: Income;
}

const IncomeForm: React.FC<IncomeFormProps> = ({ income }) => {
  const [formData, setFormData] = useState({
    amount: income?.amount || 0,
    date: income?.date || new Date().toISOString().split("T")[0],
    source: income?.source || "",
    description: income?.description || "",
  });
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = income
        ? `http://localhost:5000/api/incomes/${income.id}`
        : "http://localhost:5000/api/incomes";
      await axios[income ? "put" : "post"](url, formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      navigate("/incomes");
    } catch (err) {
      const error = err as AxiosError<{ error?: string }>;
      setError(
        error.response?.data?.error || "Erreur lors de l’enregistrement"
      );
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <TextField
        label="Montant"
        type="number"
        value={formData.amount}
        onChange={(e) =>
          setFormData({ ...formData, amount: parseFloat(e.target.value) })
        }
        fullWidth
        className={styles.input}
      />
      <TextField
        label="Date"
        type="date"
        value={formData.date}
        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
        fullWidth
        className={styles.input}
      />
      <TextField
        label="Source"
        value={formData.source}
        onChange={(e) => setFormData({ ...formData, source: e.target.value })}
        fullWidth
        className={styles.input}
      />
      <TextField
        label="Description"
        value={formData.description}
        onChange={(e) =>
          setFormData({ ...formData, description: e.target.value })
        }
        fullWidth
        className={styles.input}
      />
      {error && <p className={styles.error}>{error}</p>}
      <Button type="submit" variant="contained" className={styles.button}>
        {income ? "Modifier" : "Ajouter"}
      </Button>
    </form>
  );
};

export default IncomeForm;
