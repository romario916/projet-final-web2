const express = require("express");
const { Op } = require("sequelize");
const { Expense, Income, Category } = require("../models");
const auth = require("../middleware/auth");
const router = express.Router();

router.get("/", auth, async (req, res) => {
  const { month, year } = req.query;
  try {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    const expenses = await Expense.findAll({
      where: {
        user_id: req.user.id,
        date: { [Op.between]: [startDate, endDate] },
      },
      include: [{ model: Category, attributes: ["name"] }],
    });

    const incomes = await Income.findAll({
      where: {
        user_id: req.user.id,
        date: { [Op.between]: [startDate, endDate] },
      },
    });

    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const totalIncomes = incomes.reduce((sum, inc) => sum + inc.amount, 0);
    const balance = totalIncomes - totalExpenses;

    const categoryTotals = expenses.reduce((acc, exp) => {
      acc[exp.category_id] = (acc[exp.category_id] || 0) + exp.amount;
      return acc;
    }, {});

    const alert = balance < 0 ? "Attention : Solde négatif" : null;

    res.json({
      totalExpenses,
      totalIncomes,
      balance,
      alert,
      categoryTotals,
    });
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

module.exports = router;
