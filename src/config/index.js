import { config } from "dotenv";

config();

export default {
    token: process.env.BOT_TOKEN,
    adminId: process.env.ADMIN_ID,
    DB: {
        port: process.env.PG_PORT,
        pass: String(process.env.PG_PASS),
        host: process.env.PG_HOST,
        user: process.env.PG_USER,
        name: process.env.DB_NAME,
    },
};
