const fs = require("fs");
const path = require("path");

const adminKeyboard =
    require("../keyboards/adminOrderKeyboard");


const ADMIN_IDS =
    process.env.ADMIN_IDS
        .split(",");



async function sendOrderToAdmins(bot, order) {


    const message = `
🆕 NEW ORDER

━━━━━━━━━━━━━━

👤 Customer
${order.name}

📱 Phone
${order.phone}

📡 Operator
${order.operator}

📦 Package
${order.package_name}

💰 Price
${Number(order.package_price).toLocaleString()} Ks

💳 Payment
${order.payment_method}

🔢 Last 5 Digits
${order.payment_last5}

🆔 Order ID
#${order.id}
`;



    for (const adminId of ADMIN_IDS) {

        try {

            const path = require("path");

            const photoPath = path.join(
                __dirname,
                "../../uploads",
                order.payment_photo
            );

            await bot.sendPhoto(
                adminId,
                photoPath,
                {
                    caption: message,
                    reply_markup: adminKeyboard(order.id).reply_markup
                }
            );

        } catch (err) {

            console.error("Failed to send to admin:", adminId);

            console.error(err.response?.body || err.message);

        }

    }



}


module.exports = {
    sendOrderToAdmins
};