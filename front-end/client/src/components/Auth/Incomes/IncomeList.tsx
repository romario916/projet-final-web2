import React from "react";
import {
  List,
  ListItem,
  ListItemText,
  IconButton,
  Typography,
} from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import { Link } from "react-router-dom";
import styles from "./IncomeList.module.css";

interface IncomeListProps {
  incomes: Income[];
  onDelete: (id: number) => void;
}

const IncomeList: React.FC<IncomeListProps> = ({ incomes, onDelete }) => {
  return (
    <List className={styles.list}>
      {incomes.map((inc) => (
        <ListItem
          key={inc.id}
          className={styles.listItem}
          secondaryAction={
            <>
              <IconButton component={Link} to={`/incomes/${inc.id}/edit`}>
                <Edit />
              </IconButton>
              <IconButton onClick={() => onDelete(inc.id)}>
                <Delete />
              </IconButton>
            </>
          }
        >
          <ListItemText
            primary={`${inc.amount} € - ${inc.source}`}
            secondary={`${inc.description || ""} (${inc.date})`}
          />
        </ListItem>
      ))}
    </List>
  );
};

export default IncomeList;
