import React from "react";
import {
  List,
  ListItem,
  ListItemText,
  IconButton,
  Button,
} from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import { Link } from "react-router-dom";
import styles from "./ExpenseList.module.css";

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: number) => void;
}

const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onDelete }) => {
  return (
    <List className={styles.list}>
      {expenses.map((exp) => (
        <ListItem
          key={exp.id}
          className={styles.listItem}
          secondaryAction={
            <div className={styles.actions}>
              {exp.receipt_url && (
                <Button
                  href={exp.receipt_url}
                  target="_blank"
                  className={styles.receiptButton}
                >
                  Voir Reçu
                </Button>
              )}
              <IconButton component={Link} to={`/expenses/${exp.id}/edit`}>
                <Edit />
              </IconButton>
              <IconButton onClick={() => onDelete(exp.id)}>
                <Delete />
              </IconButton>
            </div>
          }
        >
          <ListItemText
            primary={`${exp.amount} € - ${exp.category?.name}`}
            secondary={`${exp.description || ""} (${exp.date})`}
          />
        </ListItem>
      ))}
    </List>
  );
};

export default ExpenseList;
