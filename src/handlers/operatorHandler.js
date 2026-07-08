const packageService = require("../services/packageService");

module.exports = (bot) => {

    bot.on("callback_query", async (callback) => {

        const data = callback.data;

        if (!data.startsWith("operator_")) {
            return;
        }

        await bot.answerCallbackQuery(callback.id);

        const operator =
            data === "operator_atom"
                ? "Atom" : data === "operator_mpt" ? "Mpt"
                : "Mytel";


        const operatorIcons = {
            Atom: "🟦",
            Mytel: "🟥",
            Mpt: "🟨"
        };

        const categoriesIcons = {
            Data: "📶",
            Min: "📞",
            Plan: "🎁",
            Point: "🎊"
        }

        const chatId = callback.message.chat.id;

        const categories =
            await packageService.getPackages(operator);

        await bot.sendMessage(
            chatId,
            `${operatorIcons[operator] || "📱"} ${operator} Packages\n\n ဝယ်ယူလိုသော package အား နိပ်ပေးပါရှင့်။`
        );

        for (const category in categories) {

            let text = `${categoriesIcons[category] || "📁"} ${category}\n`;
            text += "━━━━━━━━━━━━━━\n\n";

            const keyboard = [];

            for (const pkg of categories[category]) {

                text += `📦 ${pkg.name}\n`;
                text += `💰 ${pkg.price} Ks\n`;
                text += `⏳ ${pkg.duration}\n`;

                if (pkg.description) {
                    text += `📝 ${pkg.description}\n`;
                }

                text += "\n";

                keyboard.push([
                    {
                        text: `✅ ${pkg.name} (${pkg.price} Ks)`,
                        callback_data: `package_${pkg.id}`
                    }
                ]);
            }

            await bot.sendMessage(
                chatId,
                text,
                {
                    reply_markup: {
                        inline_keyboard: keyboard
                    }
                }
            );

        }

    });

};