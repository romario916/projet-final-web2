import React from "react";
import { Typography } from "@mui/material";
import CategoryManager from "../components/Categories/CategoryManager";
import styles from "./Categories.module.css";

const Categories: React.FC = () => {
  return (
    <div className={styles.container}>
      <Typography variant="h4">Gestion des Catégories</Typography>
      <CategoryManager />
    </div>
  );
};

export default Categories;
