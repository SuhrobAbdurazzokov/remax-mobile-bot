import { Markup } from "telegraf";
import config from "../config/index.js";
import Product from "../models/product.model.js";

const adminId = Number(config.adminId);
const basket = {};

export function basketModule(bot, mainMenuButtons) {
    try {
        bot.hears(mainMenuButtons[2], async (ctx) => {
            const userId = ctx.from.id;
            const items = basket[userId] || [];

            if (items.length === 0) {
                return ctx.reply("🛒 Savatingiz bo'sh.");
            }

            let text = "🛒 Sizning savatingiz:\n\n";
            let total = 0;

            items.forEach((item, i) => {
                text += `${i + 1}. ${item.name} - ${item.price} so'm x ${
                    item.qty
                }\n`;
                total += item.price * item.qty;
            });

            text += `\n💰 Umumiy summa: ${total} so'm`;

            await ctx.reply(
                text,
                Markup.keyboard([["✅ Buyurtma berish"], ["⬅️ Ortga"]]).resize()
            );
        });

        bot.hears("⬅️ Ortga", (ctx) => {
            const buttons = [
                [mainMenuButtons[0], mainMenuButtons[1]],
                [mainMenuButtons[2], mainMenuButtons[3], mainMenuButtons[4]],
            ].map((row) => row.filter(Boolean)); // undefined tugmalarni olib tashlaydi

            ctx.reply(
                "🔙 Asosiy menyuga qaytdingiz",
                Markup.keyboard(buttons).resize()
            );
        });

        bot.hears("✅ Buyurtma berish", async (ctx) => {
            ctx.reply(
                "📍 Buyurtmani jo'natish uchun lokatsiyangizni yuboring:",
                Markup.keyboard([
                    [Markup.button.locationRequest("📍 Lokatsiyani yuborish")],
                ])
                    .resize()
                    .oneTime()
            );
        });

        bot.on("location", async (ctx) => {
            const userId = ctx.from.id;
            const items = basket[userId] || [];

            if (items.length === 0) {
                return ctx.reply("⚠️ Savat bo'sh!");
            }

            const { latitude, longitude } = ctx.message.location;
            let total = 0;

            let orderText = `🆕 Yangi buyurtma!\n👤 ${ctx.from.first_name} ${
                ctx.from.last_name || ""
            } (@${ctx.from.username || "no username"})\n\n`;
            orderText += "📦 Buyurtmalar:\n";

            items.forEach((item, i) => {
                orderText += `${i + 1}. ${item.name} - ${item.price} so'm x ${
                    item.qty
                }\n`;
                total += item.price * item.qty;
            });

            orderText += `\n💰 Umumiy: ${total} so'm`;
            orderText += `\n📍 Lokatsiya: https://www.google.com/maps?q=${latitude},${longitude}`;

            await ctx.telegram.sendMessage(adminId, orderText);

            await ctx.reply(
                "✅ Buyurtmangiz qabul qilindi! Tez orada bog'lanamiz."
            );

            basket[userId] = [];
        });

        bot.action(/add_(\d+)/, async (ctx) => {
            const productId = ctx.match[1];
            const product = await Product.findByPk(productId);

            if (!product) {
                return ctx.reply("❌ Mahsulot topilmadi!");
            }

            const userId = ctx.from.id;
            if (!basket[userId]) basket[userId] = [];

            basket[userId].push({ ...product.dataValues, qty: 1 });

            await ctx.reply(`🛒 ${product.name} savatga qo'shildi!`);
            await ctx.answerCbQuery();
        });
    } catch (error) {
        console.log("/basket'da xatolik:", error.message);
    }
}
