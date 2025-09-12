import React, { useState } from "react";
import {
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import Summary from "../components/Dashboard/Summary";
import Charts from "../components/Dashboard/Charts";
import styles from "./Dashboard.module.css";

const Dashboard: React.FC = () => {
  const [month, setMonth] = useState<number>(new Date().getMonth() + 1);
  const [year, setYear] = useState<number>(new Date().getFullYear());

  return (
    <div className={styles.container}>
      <Typography variant="h4">Tableau de Bord</Typography>
      <div className={styles.filters}>
        <FormControl className={styles.filter}>
          <InputLabel>Mois</InputLabel>
          <Select
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
          >
            {Array.from({ length: 12 }, (_, i) => (
              <MenuItem key={i + 1} value={i + 1}>
                {i + 1}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl className={styles.filter}>
          <InputLabel>Année</InputLabel>
          <Select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
          >
            {Array.from({ length: 5 }, (_, i) => (
              <MenuItem key={i} value={new Date().getFullYear() - i}>
                {new Date().getFullYear() - i}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
      <Summary month={month} year={year} />
      <Charts month={month} year={year} />
    </div>
  );
};

export default Dashboard;
