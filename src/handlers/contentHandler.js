const bot = require("../bot");

module.exports = () => {

    bot.on("message", async (msg) => {

        if (msg.text !== "📞 Contact Admin") {

            return;

        }

        await bot.sendMessage(

            msg.chat.id,

            `💁‍♂️ Admin သို့ ဆက်သွယ်ရန် 👉 https://t.me/poepoe2313`

        );

    });

};