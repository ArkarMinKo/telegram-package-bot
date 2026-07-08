const sessionService =
    require("../services/sessionService");

const packageService =
    require("../services/packageService");

const orderService =
    require("../services/orderService");

const paymentKeyboard =
    require("../keyboards/paymentKeyboard");

module.exports = (bot) => {

    bot.on("message", async (msg) => {

        const telegramId = msg.from.id;

        const session =
            await sessionService.getSession(
                telegramId
            );

        if (!session) {

            return;

        }

        if (session.current_step !== "phone") {

            return;

        }

        const phone =
            msg.text.trim();
        
        if (!msg.text) return;
        if (phone.startsWith("/")) {
            return;
        }

        const regex =
            /^(09|\+959|959)[0-9]{7,11}$/;

        if (!regex.test(phone)) {

            await bot.sendMessage(

                msg.chat.id,

                "❌ ဖုန်းနံပါတ် မှားယွင်းနေပါသည် 😔.\n\nExample:\n09420000000"

            );

            return;

        }

        const pkg =
            await packageService.getPackageById(
                session.selected_package_id
            );

        const order =
            await orderService.createDraftOrder(

                telegramId,

                pkg,

                phone

            );

        await sessionService.saveSession(

            telegramId,

            session.selected_package_id,

            "payment_method"

        );

        await bot.sendMessage(

            msg.chat.id,

            `✅ Phone Number

${phone}

Order Code

#${order.orderCode}

Payment Method ရွေးချယ်ပေးပါရှင့်။🫶`,

            paymentKeyboard

        );

    });

};