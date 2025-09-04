import { join } from "path";

export function about(bot, mainMenuButtons) {
    const logoImage = join(process.cwd(), "logo.png");
    try {
        bot.hears(mainMenuButtons[1], async (ctx) => {
            ctx.replyWithPhoto(
                { source: logoImage },
                {
                    caption: `Remax Mobile do'koni 2018 - yilda Oqqorg'on tumanida tashkil topgan bo'lib...`,
                }
            );
        });
    } catch (error) {
        console.log("/about'da xatolik: ", error.message);
    }
}
