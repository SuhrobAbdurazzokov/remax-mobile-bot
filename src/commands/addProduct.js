import Product from "../models/product.model.js";
import config from "../config/index.js";

const adminId = Number(config.adminId);

// kategoriyalar ro‘yxati
const categories = {
    1: "telefonlar",
    2: "quloqchinlar",
    3: "zaryadkalar",
    4: "obloshka",
    5: "chehol",
};

// captionni ishonchli parselash uchun funksiya
function parseCaption(caption) {
    // (nomi) (narx) (miqdor) (kategoriya)
    const m = caption
        .trim()
        .match(/^(.*)\s+(\d[\d\s'.,]*)\s+(\d[\d\s'.,]*)\s+(\d+)\s*$/s);
    if (!m) return null;

    const name = m[1].replace(/\s+/g, " ").trim();
    const price = parseInt(m[2].replace(/[^\d]/g, ""), 10);
    const quantity = parseInt(m[3].replace(/[^\d]/g, ""), 10);
    const categoryNum = parseInt(m[4], 10);

    if (
        !name ||
        Number.isNaN(price) ||
        Number.isNaN(quantity) ||
        Number.isNaN(categoryNum)
    ) {
        return null;
    }
    return { name, price, quantity, categoryNum };
}

export async function addProduct(bot, mainMenuButtons) {
    try {
        bot.hears(mainMenuButtons[3], async (ctx) => {
            if (ctx.from.id !== adminId) {
                return ctx.reply("❌ Noto'g'ri so'rov");
            }

            return ctx.reply(`
Mahsulot qo'shish formati: 

📸 Rasm
✍️ Nomi
💰 Narxi
📦 Miqdori
#️⃣ Kategoriya raqami

1. Telefonlar
2. Quloqchinlar
3. Zaryadkalar
4. Obloşkalar
5. Chehol
      `);
        });

        bot.on("photo", async (ctx) => {
            if (ctx.from.id !== adminId) {
                return ctx.reply("❌ Noto'g'ri so'rov!");
            }

            const caption = ctx.message.caption;
            if (!caption) {
                return ctx.reply(
                    "⚠️ Format noto'g'ri! Nomi Narxi Miqdori Category yozing."
                );
            }

            const parsed = parseCaption(caption);
            if (!parsed) {
                return ctx.reply(
                    "⚠️ Formatni tekshiring: «Nomi Narxi Miqdori Category».\nMasalan:\nQuloqchin 200000 50 2"
                );
            }

            const { name, price, quantity, categoryNum } = parsed;
            if (!categories[categoryNum]) {
                return ctx.reply(
                    "⚠️ Bunday kategoriya yo'q! 1-5 oralig'ida tanlang."
                );
            }

            const fileId = ctx.message.photo.at(-1).file_id;

            await Product.create({
                name,
                price,
                quantity,
                image: fileId,
                category: categories[categoryNum],
            });

            return ctx.replyWithPhoto(fileId, {
                caption: `✅ ${name} qo'shildi.\n💰 Narxi: ${price} so'm\n📦 Miqdori: ${quantity} dona\n🗂 Kategoriya: ${categories[categoryNum]}`,
            });
        });
    } catch (error) {
        console.log("/addProduct'da xatolik: ", error.message);
    }
}
