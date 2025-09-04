import { Sequelize } from "sequelize";
import config from "../config/index.js";

const sequelize = new Sequelize({
    host: config.DB.host,
    password: config.DB.pass,
    username: config.DB.user,
    port: config.DB.port,
    database: config.DB.name,
    dialect: "postgres",
    logging: false,
});

export default sequelize;
