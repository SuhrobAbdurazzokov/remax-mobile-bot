import config from "./config/index.js";
import { Telegraf } from "telegraf";
import { start } from "./commands/start.js";
import { register } from "./commands/register.js";
import sequelize from "./db/index.js";
import { about } from "./commands/about.js";
import { addProduct } from "./commands/addProduct.js";
import { getProducts } from "./commands/getProducts.js";
import { basketModule } from "./commands/basket.js";

const token = config.token;

export async function botLaunch() {
    const bot = new Telegraf(token);

    const mainMenuButtons = [
        "Mahsulotlar ro'yxati 🗒",
        "Biz haqimizda ℹ️",
        "Savat 🛒",
        "Mahsulot qo'shish ➕📱",
    ];

    about(bot, mainMenuButtons);
    addProduct(bot, mainMenuButtons);
    getProducts(bot, mainMenuButtons);
    basketModule(bot, mainMenuButtons);

    await sequelize.sync({ alter: true });

    await start(bot);
    await register(bot, mainMenuButtons);

    bot.launch();
    console.log("Bot running...");
}
