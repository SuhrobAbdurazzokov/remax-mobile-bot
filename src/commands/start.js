import { Markup } from "telegraf";

export async function start(bot) {
    try {
        bot.start(async (ctx) => {
            await ctx.reply(
                "Remax Mobile do'konimizga xush kelibsiz hurmatli mijoz!😊"
            );

            ctx.reply(
                `
				Ro'yxatdan o'tishingiz uchun "📞 Ro'yxatdan o'tish" tugmasini bosing.😊`,
                Markup.keyboard([
                    Markup.button.contactRequest("📞 Ro'yxatdan o'tish"),
                ])
                    .resize()
                    .oneTime()
            );
        });
    } catch (error) {
        console.log("/start'da xatolik: ", error.message);
    }
}
