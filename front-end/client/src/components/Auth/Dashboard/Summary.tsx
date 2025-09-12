import React from "react";
import { Typography } from "@mui/material";
import styles from "./Summary.module.css";

interface SummaryProps {
  totalIncomes: number;
  totalExpenses: number;
  balance: number;
  alert?: string;
}

const Summary: React.FC<SummaryProps> = ({
  totalIncomes,
  totalExpenses,
  balance,
  alert,
}) => {
  return (
    <div className={styles.container}>
      <Typography>Revenus : {totalIncomes} €</Typography>
      <Typography>Dépenses : {totalExpenses} €</Typography>
      <Typography>Solde : {balance} €</Typography>
      {alert && (
        <Typography color="error" className={styles.alert}>
          {alert}
        </Typography>
      )}
    </div>
  );
};

export default Summary;
