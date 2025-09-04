import User from "../models/user.model.js";
import config from "../config/index.js";
import { Markup } from "telegraf";

const adminId = Number(config.adminId);

export async function register(bot, mainMenuButtons) {
    try {
        bot.on("contact", async (ctx) => {
            const userId = ctx.from.id;
            const contact = ctx.message?.contact;
            const phone = contact?.phone_number;

            const existsUser = await User.findOne({ where: { id: userId } });

            let buttons = [
                [
                    Markup.button.text(mainMenuButtons[0]),
                    Markup.button.text(mainMenuButtons[1]),
                    Markup.button.text(mainMenuButtons[2]),
                ],
            ];

            if (userId === adminId) {
                buttons.push([Markup.button.text(mainMenuButtons[3])]);
            }

            if (existsUser) {
                return ctx.reply(
                    "‼️ Hurmatli mijoz, siz allaqachon ro'yxatdan o'tgansiz! 😊",
                    Markup.keyboard(buttons).resize()
                );
            }

            await User.create({
                id: userId,
                username: ctx.from.username || null,
                first_name: ctx.from.first_name || null,
                last_name: ctx.from.last_name || null,
                phone: phone || null,
            });

            return ctx.reply(
                `✅ Ro'yxatdan muvaffaqiyatli o'tdingiz`,
                Markup.keyboard(buttons).resize()
            );
        });
    } catch (error) {
        console.log("/register'da xatolik: ", error.message);
    }
}
