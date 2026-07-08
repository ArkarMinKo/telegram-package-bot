const db = require("../db");
const keyboard = require("../keyboards/mainKeyboard");

module.exports = (bot) => {

    bot.onText(/^\/start$/, async (msg) => {

        const chatId = msg.chat.id;

        const telegramId = msg.from.id;
        const name = msg.from.first_name || "";
        const username = msg.from.username || "";

        try {

            const sql = `
                INSERT INTO users
                (telegram_id,name,username)
                VALUES (?,?,?)
                ON DUPLICATE KEY UPDATE
                    name=VALUES(name),
                    username=VALUES(username)
            `;

            await db.query(sql, [
                telegramId,
                name,
                username
            ]);

            bot.sendMessage(
                chatId,
                `
                    👋 မင်္ဂလာပါ ${name}
Plugo Mobile Packages မှ ကြိုဆိုပါတယ် ရှင့်။ 🫶
ကျေးဇူးပြု၍ ကြိုက်နှစ်သက်ရာ တစ်ခုကို ရွေးချယ်ပေးပါ ရှင့်။
                `,
                
                keyboard
            );

        } catch (err) {

            console.log(err);

            bot.sendMessage(
                chatId,
                "Server Error."
            );

        }

    });

};