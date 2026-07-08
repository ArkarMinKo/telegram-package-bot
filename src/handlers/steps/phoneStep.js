const packageService = require("../../services/packageService");
const orderService = require("../../services/orderService");
const sessionService = require("../../services/sessionService");
const paymentKeyboard = require("../../keyboards/paymentKeyboard");


module.exports = async (bot, msg, session) => {
    if (!msg || !msg.text) {
        await bot.sendMessage(
            msg.chat.id,
            "❌ ကျေးဇူးပြု၍ ဖုန်းနံပါတ်ကို စာသားဖြင့် ရိုက်ထည့်ပေးပါရန်။"
        );
        return;
    }

    const phone = msg.text.trim();


    const regex = /^(09|\+959|959)[0-9]{7,11}$/;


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
            msg.from.id,
            pkg,
            phone
        );


    await sessionService.saveSession(
        msg.from.id,
        session.selected_package_id,
        "payment_method",
        order.id
    );


    await bot.sendMessage(
        msg.chat.id,
        `✅ Phone: ${phone}\n\nPayment Method ရွေးချယ်ပေးပါရှင့်။`,
        paymentKeyboard
    );

};