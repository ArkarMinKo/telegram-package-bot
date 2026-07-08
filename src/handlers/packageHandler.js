const sessionService = require("../services/sessionService");

module.exports = (bot) => {

    bot.on("callback_query", async (callback) => {

        const data = callback.data;

        if (!data.startsWith("package_")) {
            return;
        }

        await bot.answerCallbackQuery(callback.id);

        const packageId = Number(
            data.replace("package_", "")
        );

        const telegramId = callback.from.id;

        await sessionService.saveSession(
            telegramId,
            packageId,
            "phone"
        );

        await bot.sendMessage(
            callback.message.chat.id,
            `📱 ဖုန်းနံပါတ်ကို ရိုက်ထည့်ပေးပါ ရှင့်။\n\nExample:\n09420000000`
        );

    });

};