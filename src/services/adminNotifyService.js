const fs = require("fs");
const path = require("path");
const adminKeyboard = require("../keyboards/adminOrderKeyboard");

const ADMIN_IDS = process.env.ADMIN_IDS.split(",");

function escapeHTML(str) {
    if (!str) return '';
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function sendOrderToAdmins(bot, order) {
    const message = `
🆕 NEW ORDER

━━━━━━━━━━━━━━

👤 Customer
${escapeHTML(order.name)}

📱 Phone
<code>${escapeHTML(order.phone)}</code>

📡 Operator
<code>${escapeHTML(order.operator)}</code>

📦 Package
<code>${escapeHTML(order.package_name)}</code>

💰 Price
${Number(order.package_price).toLocaleString()} Ks

💳 Payment
${escapeHTML(order.payment_method)}

🔢 Last 5 Digits
${escapeHTML(order.payment_last5)}

🆔 Order ID
#${escapeHTML(order.id)}
`;

    for (const adminId of ADMIN_IDS) {
        try {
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