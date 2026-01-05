import { Sequelize, DataTypes } from "sequelize";
import dbConfig from "../config/db-config.js";
import UserModel from "./user.js";
import ProductModel from "./product.js";

const sequelize = new Sequelize(
  dbConfig.DATABASE,
  dbConfig.USER,
  dbConfig.PASSWORD,
  {
    host: dbConfig.HOST,
    dialect: dbConfig.DIALECT,
    logging: false
  }
);

const db = {};

db.sequelize = sequelize;

db.models = {};
db.models.User = UserModel(sequelize, DataTypes);
db.models.Product = ProductModel(sequelize, DataTypes);

export default db;
