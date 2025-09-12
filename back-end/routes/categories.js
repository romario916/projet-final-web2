const express = require("express");
const { check, validationResult } = require("express-validator");
const { Category, Expense } = require("../models");
const auth = require("../middleware/auth");
const router = express.Router();

router.get("/", auth, async (req, res) => {
  try {
    const categories = await Category.findAll({
      where: { user_id: [req.user.id, null] },
    });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

router.post(
  "/",
  auth,
  [check("name").notEmpty().withMessage("Nom requis")],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { name } = req.body;
    try {
      const category = await Category.create({
        name,
        user_id: req.user.id,
        is_default: false,
      });
      res.json(category);
    } catch (err) {
      res.status(500).json({ error: "Erreur serveur" });
    }
  }
);

router.delete("/:id", auth, async (req, res) => {
  try {
    const category = await Category.findOne({
      where: { id: req.params.id, user_id: req.user.id, is_default: false },
    });
    if (!category)
      return res
        .status(404)
        .json({ error: "Catégorie non trouvée ou par défaut" });

    const expenseCount = await Expense.count({
      where: { category_id: req.params.id },
    });
    if (expenseCount > 0)
      return res
        .status(400)
        .json({ error: "Catégorie utilisée dans des dépenses" });

    await category.destroy();
    res.json({ message: "Catégorie supprimée" });
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

module.exports = router;
