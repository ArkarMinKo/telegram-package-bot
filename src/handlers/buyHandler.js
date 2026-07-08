const operatorKeyboard = require("../keyboards/operatorKeyboard");


module.exports = (bot) => {


    bot.on(
        "message",
        async (msg) => {


            if (msg.text !== "📱 Buy Package") {
                return;
            }


            await bot.sendMessage(
                msg.chat.id,

                `📱 Select Operator

Operator ရွေးချယ်ပေးပါ ရှင့်။ 🫶:
`,
                operatorKeyboard
            );


        }
    );
};