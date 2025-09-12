const express = require("express");
const { check, validationResult } = require("express-validator");
const { Expense, Category } = require("../models");
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");
const router = express.Router();

router.get("/", auth, async (req, res) => {
  try {
    const expenses = await Expense.findAll({
      where: { user_id: req.user.id },
      include: [{ model: Category, attributes: ["name"] }],
    });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.post(
  "/",
  auth,
  upload.single("receipt"),
  [
    check("amount").isFloat({ min: 0 }).withMessage("Montant invalide"),
    check("date").isISO8601().withMessage("Date invalide"),
    check("category_id").isInt().withMessage("Catégorie invalide"),
    check("type")
      .isIn(["ponctuelle", "récurrente"])
      .withMessage("Type invalide"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const {
      amount,
      date,
      category_id,
      description,
      type,
      start_date,
      end_date,
    } = req.body;
    try {
      const category = await Category.findByPk(category_id);
      if (!category)
        return res.status(400).json({ error: "Catégorie non trouvée" });

      const expense = await Expense.create({
        user_id: req.user.id,
        amount,
        date,
        category_id,
        description,
        type,
        receipt_url: req.file ? `/uploads/${req.file.filename}` : null,
        start_date: type === "récurrente" ? start_date : null,
        end_date: type === "récurrente" ? end_date : null,
      });
      res.json(expense);
    } catch (err) {
      res.status(500).json({ error: "Erreur serveur" });
    }
  }
);

router.put("/:id", auth, upload.single("receipt"), async (req, res) => {
  try {
    const expense = await Expense.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!expense) return res.status(404).json({ error: "Dépense non trouvée" });

    const {
      amount,
      date,
      category_id,
      description,
      type,
      start_date,
      end_date,
    } = req.body;
    await expense.update({
      amount,
      date,
      category_id,
      description,
      type,
      receipt_url: req.file
        ? `/uploads/${req.file.filename}`
        : expense.receipt_url,
      start_date: type === "récurrente" ? start_date : null,
      end_date: type === "récurrente" ? end_date : null,
    });
    res.json(expense);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const expense = await Expense.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!expense) return res.status(404).json({ error: "Dépense non trouvée" });

    await expense.destroy();
    res.json({ message: "Dépense supprimée" });
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

module.exports = router;
