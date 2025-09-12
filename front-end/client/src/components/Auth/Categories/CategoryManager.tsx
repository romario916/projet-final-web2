import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import axios, { AxiosError } from "axios";
import { Category } from "../../types";
import styles from "./CategoryManager.module.css";

const CategoryManager: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get<Category[]>(
          "http://localhost:5000/api/categories",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        setCategories(response.data);
      } catch (err) {
        setError("Erreur lors du chargement des catégories");
      }
    };
    fetchCategories();
  }, []);

  const handleAdd = async () => {
    try {
      const response = await axios.post<Category>(
        "http://localhost:5000/api/categories",
        { name },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setCategories([...categories, response.data]);
      setName("");
    } catch (err) {
      const error = err as AxiosError<{ error?: string }>;
      setError(error.response?.data?.error || "Erreur lors de l’ajout");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://localhost:5000/api/categories/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setCategories(categories.filter((cat) => cat.id !== id));
    } catch (err) {
      const error = err as AxiosError<{ error?: string }>;
      setError(error.response?.data?.error || "Erreur lors de la suppression");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.form}>
        <TextField
          label="Nouvelle catégorie"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
          className={styles.input}
        />
        <Button
          onClick={handleAdd}
          variant="contained"
          className={styles.button}
        >
          Ajouter
        </Button>
      </div>
      {error && <p className={styles.error}>{error}</p>}
      <List className={styles.list}>
        {categories.map((cat) => (
          <ListItem
            key={cat.id}
            className={styles.listItem}
            secondaryAction={
              !cat.is_default && (
                <IconButton onClick={() => handleDelete(cat.id)}>
                  <Delete />
                </IconButton>
              )
            }
          >
            <ListItemText primary={cat.name} />
          </ListItem>
        ))}
      </List>
    </div>
  );
};

export default CategoryManager;
