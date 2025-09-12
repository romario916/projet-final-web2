const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { check, validationResult } = require("express-validator");
const { User, Category } = require("../models");
const { jwtSecret } = require("../config/config");
const auth = require("../middleware/auth");
const router = express.Router();

router.post(
  "/signup",
  [
    check("email").isEmail().withMessage("Email invalide"),
    check("password")
      .isLength({ min: 6 })
      .withMessage("Mot de passe trop court"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;
    try {
      let user = await User.findOne({ where: { email } });
      if (user) return res.status(400).json({ error: "Email déjà utilisé" });

      const hashedPassword = await bcrypt.hash(password, 10);
      user = await User.create({ email, password: hashedPassword });

      await Category.bulkCreate(
        [
          { name: "Nourriture", is_default: true },
          { name: "Transport", is_default: true },
          { name: "Logement", is_default: true },
        ],
        { individualHooks: true }
      );

      const token = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: "1h" });
      res.json({ token });
    } catch (err) {
      res.status(500).json({ error: "Erreur serveur" });
    }
  }
);

router.post(
  "/login",
  [
    check("email").isEmail().withMessage("Email invalide"),
    check("password").exists().withMessage("Mot de passe requis"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;
    try {
      const user = await User.findOne({ where: { email } });
      if (!user)
        return res.status(400).json({ error: "Utilisateur non trouvé" });

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch)
        return res.status(400).json({ error: "Mot de passe incorrect" });

      const token = jwt.sign({ id: user.id }, jwtSecret, { expiresIn: "1h" });
      res.json({ token });
    } catch (err) {
      res.status(500).json({ error: "Erreur serveur" });
    }
  }
);

router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ["id", "email", "created_at"],
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
});

module.exports = router;
