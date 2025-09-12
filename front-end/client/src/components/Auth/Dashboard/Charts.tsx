import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Summary } from "../../types";
import styles from "./Charts.module.css";

ChartJS.register(ArcElement, Tooltip, Legend);

interface ChartsProps {
  summary: Summary;
  categories: { [key: string]: string };
}

const Charts: React.FC<ChartsProps> = ({ summary, categories }) => {
  const pieData = {
    labels: Object.keys(summary.categoryTotals).map(
      (id) => categories[id] || `Catégorie ${id}`
    ),
    datasets: [
      {
        data: Object.values(summary.categoryTotals),
        backgroundColor: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"],
        borderColor: ["#FFFFFF", "#FFFFFF", "#FFFFFF", "#FFFFFF"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className={styles.container}>
      <h3>Répartition des Dépenses</h3>
      <div className={styles.chart}>
        <Pie
          data={pieData}
          options={{
            responsive: true,
            plugins: {
              legend: { position: "top", labels: { color: "#333" } },
              title: { display: true, text: "Par Catégorie", color: "#333" },
            },
          }}
        />
      </div>
    </div>
  );
};

export default Charts;
