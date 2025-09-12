const express = require("express");
const { check, validationResult } = require("express-validator");
const { Income } = require("../models");
const auth = require("../middleware/auth");
const router = express.Router();

router.get("/", auth, async (req, res) => {
  try {
    const incomes = await Income.findAll({ where: { user_id: req.user.id } });
    res.json(incomes);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.post(
  "/",
  auth,
  [
    check("amount").isFloat({ min: 0 }).withMessage("Montant invalide"),
    check("date").isISO8601().withMessage("Date invalide"),
    check("source").notEmpty().withMessage("Source requise"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { amount, date, source, description } = req.body;
    try {
      const income = await Income.create({
        user_id: req.user.id,
        amount,
        date,
        source,
        description,
      });
      res.json(income);
    } catch (err) {
      res.status(500).json({ error: "Erreur serveur" });
    }
  }
);

router.put("/:id", auth, async (req, res) => {
  try {
    const income = await Income.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!income) return res.status(404).json({ error: "Revenu non trouvé" });

    const { amount, date, source, description } = req.body;
    await income.update({ amount, date, source, description });
    res.json(income);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const income = await Income.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!income) return res.status(404).json({ error: "Revenu non trouvé" });

    await income.destroy();
    res.json({ message: "Revenu supprimé" });
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

module.exports = router;
