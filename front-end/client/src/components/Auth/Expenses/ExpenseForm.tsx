import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from "@mui/material";
import axios, { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { Category, Expense } from "../../types";
import styles from "./ExpenseForm.module.css";

interface ExpenseFormProps {
  expense?: Expense;
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ expense }) => {
  const [formData, setFormData] = useState({
    amount: expense?.amount || 0,
    date: expense?.date || new Date().toISOString().split("T")[0],
    category_id: expense?.category_id || 0,
    description: expense?.description || "",
    type: expense?.type || "ponctuelle",
    start_date: expense?.start_date || "",
    end_date: expense?.end_date || "",
  });
  const [categories, setCategories] = useState<Category[]>([]);
  const [receipt, setReceipt] = useState<File | null>(null);
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      const response = await axios.get<Category[]>(
        "http://localhost:5000/api/categories",
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setCategories(response.data);
    };
    fetchCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) =>
      data.append(key, value.toString())
    );
    if (receipt) data.append("receipt", receipt);

    try {
      const url = expense
        ? `http://localhost:5000/api/expenses/${expense.id}`
        : "http://localhost:5000/api/expenses";
      await axios[expense ? "put" : "post"](url, data, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      navigate("/expenses");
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
      <FormControl fullWidth className={styles.input}>
        <InputLabel>Catégorie</InputLabel>
        <Select
          value={formData.category_id}
          onChange={(e) =>
            setFormData({ ...formData, category_id: parseInt(e.target.value) })
          }
        >
          {categories.map((cat) => (
            <MenuItem key={cat.id} value={cat.id}>
              {cat.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <TextField
        label="Description"
        value={formData.description}
        onChange={(e) =>
          setFormData({ ...formData, description: e.target.value })
        }
        fullWidth
        className={styles.input}
      />
      <FormControl fullWidth className={styles.input}>
        <InputLabel>Type</InputLabel>
        <Select
          value={formData.type}
          onChange={(e) =>
            setFormData({
              ...formData,
              type: e.target.value as "ponctuelle" | "récurrente",
            })
          }
        >
          <MenuItem value="ponctuelle">Ponctuelle</MenuItem>
          <MenuItem value="récurrente">Récurrente</MenuItem>
        </Select>
      </FormControl>
      {formData.type === "récurrente" && (
        <>
          <TextField
            label="Date de début"
            type="date"
            value={formData.start_date}
            onChange={(e) =>
              setFormData({ ...formData, start_date: e.target.value })
            }
            fullWidth
            className={styles.input}
          />
          <TextField
            label="Date de fin"
            type="date"
            value={formData.end_date}
            onChange={(e) =>
              setFormData({ ...formData, end_date: e.target.value })
            }
            fullWidth
            className={styles.input}
          />
        </>
      )}
      <input
        type="file"
        accept=".jpg,.png,.pdf"
        onChange={(e) => setReceipt(e.target.files?.[0] || null)}
        className={styles.fileInput}
      />
      {error && <p className={styles.error}>{error}</p>}
      <Button type="submit" variant="contained" className={styles.button}>
        {expense ? "Modifier" : "Ajouter"}
      </Button>
    </form>
  );
};

export default ExpenseForm;
