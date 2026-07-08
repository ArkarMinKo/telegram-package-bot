const db = require("../db");

const sessionService =
    require("../services/sessionService");


module.exports = (bot) => {


    bot.on("callback_query", async (callback) => {


        const data = callback.data;


        if (
            data !== "payment_kbz" &&
            data !== "payment_wave"
        ) {
            return;
        }


        await bot.answerCallbackQuery(
            callback.id
        );


        const paymentMethod =
            data === "payment_kbz"
                ? "KBZPay"
                : "WavePay";

        const paymentPhone = 
            data === "payment_kbz"
                ? "09660745105"
                : "09660745105";

        const paymentName = 
            data === "payment_kbz"
                ? "Poe Poe San"
                : "Poe Poe San";

        const telegramId =
            callback.from.id;



        const session =
            await sessionService.getSession(
                telegramId
            );


        if (!session || !session.order_id) {

            await bot.sendMessage(
                callback.message.chat.id,
                "❌ Order session expired."
            );

            return;

        }



        await db.query(
            `
        UPDATE orders

        SET payment_method = ?

        WHERE id = ?

        `,
            [
                paymentMethod,
                session.order_id
            ]
        );



        await sessionService.saveSession(

            telegramId,

            session.selected_package_id,

            "payment_photo",

            session.order_id

        );

        await bot.sendMessage(
            callback.message.chat.id,
            `💳 Payment Method: ${paymentMethod === 'KBZPay' ? '🔵' : '🟡'} ${paymentMethod}\n📞 Phone: <code>${paymentPhone}</code>\n👤 Account Name: ${paymentName}\n\nကျေးဇူးပြု၍ ငွေလွှဲ screenshot ပေးပို့ပေးပါရှင့် 📸\nပုံပို့ပြီးရင် ခတ္တ ခဏ စောင့်ဆိုင်းပေးပါနော်🤞`,
            { parse_mode: "HTML" }
        );


    });


};