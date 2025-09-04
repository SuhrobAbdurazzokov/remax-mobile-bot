import { Markup } from "telegraf";
import Product from "../models/product.model.js";

export function getProducts(bot, mainMenuButtons) {
    try {
        bot.hears(mainMenuButtons[0], async (ctx) => {
            return ctx.reply(
                "🗂 Kategoriya tanlang:",
                Markup.inlineKeyboard([
                    [Markup.button.callback("📱 Telefonlar", "cat_telefonlar")],
                    [
                        Markup.button.callback(
                            "🎧 Quloqchinlar",
                            "cat_quloqchinlar"
                        ),
                    ],
                    [
                        Markup.button.callback(
                            "🔌 Zaryadkalar",
                            "cat_zaryadkalar"
                        ),
                    ],
                    [Markup.button.callback("📂 Chehol", "cat_chehol")],
                    [Markup.button.callback("⬅️ Ortga", "back_main")],
                ])
            );
        });

        bot.action(/cat_(.+)/, async (ctx) => {
            const category = ctx.match[1];
            await ctx.answerCbQuery();

            const products = await Product.findAll({ where: { category } });

            if (products.length === 0) {
                return ctx.reply("❌ Bu kategoriyada mahsulot yo'q.");
            }

            for (let product of products) {
                await ctx.replyWithPhoto(product.image, {
                    caption: `📱 ${product.name}\n💰 ${product.price} so'm\n📦 ${product.quantity} dona\n🗂 Kategoriya: ${product.category}`,
                    ...Markup.inlineKeyboard([
                        [
                            Markup.button.callback(
                                "🛒 Savatga qo'shish",
                                `add_${product.id}`
                            ),
                        ],
                        [Markup.button.callback("⬅️ Ortga", "back_categories")],
                    ]),
                });
            }
        });

        bot.action("back_categories", async (ctx) => {
            await ctx.answerCbQuery();
            return ctx.reply(
                "🗂 Kategoriya tanlang:",
                Markup.inlineKeyboard([
                    [Markup.button.callback("📱 Telefonlar", "cat_telefonlar")],
                    [
                        Markup.button.callback(
                            "🎧 Quloqchinlar",
                            "cat_quloqchinlar"
                        ),
                    ],
                    [
                        Markup.button.callback(
                            "🔌 Zaryadkalar",
                            "cat_zaryadkalar"
                        ),
                    ],
                    [Markup.button.callback("📂 Chehol", "cat_chehol")],
                    [Markup.button.callback("⬅️ Ortga", "back_main")],
                ])
            );
        });

        bot.action("back_main", async (ctx) => {
            await ctx.answerCbQuery();
            return ctx.reply(
                "🔙 Asosiy menyu:",
                Markup.keyboard([
                    [mainMenuButtons[0], mainMenuButtons[1]],
                    [
                        mainMenuButtons[2],
                        mainMenuButtons[3],
                        mainMenuButtons[4],
                    ],
                ]).resize()
            );
        });
    } catch (error) {
        console.log("/getProducts'da xatolik: ", error.message);
    }
}
