const sequelize = require("../config/database");
const User = require("./User");
const Expense = require("./Expense");
const Income = require("./Income");
const Category = require("./Category");

User.hasMany(Expense, { foreignKey: "user_id" });
Expense.belongsTo(User, { foreignKey: "user_id" });

User.hasMany(Income, { foreignKey: "user_id" });
Income.belongsTo(User, { foreignKey: "user_id" });

User.hasMany(Category, { foreignKey: "user_id" });
Category.belongsTo(User, { foreignKey: "user_id" });

Expense.belongsTo(Category, { foreignKey: "category_id" });
Category.hasMany(Expense, { foreignKey: "category_id" });

module.exports = { sequelize, User, Expense, Income, Category };
