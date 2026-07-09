const fs = require("fs");
const path = require("path");

const adminKeyboard =
    require("../keyboards/adminOrderKeyboard");


const ADMIN_IDS =
    process.env.ADMIN_IDS
        .split(",");

function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}


async function sendOrderToAdmins(bot, order) {


    const message = `
🆕 NEW ORDER

━━━━━━━━━━━━━━

👤 Customer
${escapeHTML(order.name)}

📱 Phone
<code>${order.phone}</code>

📡 Operator
<code>${order.operator}</code>

📦 Package
<code>${order.package_name}</code>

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
                    parse_mode: "HTML",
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