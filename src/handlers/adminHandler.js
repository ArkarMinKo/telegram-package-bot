const db = require("../db");
const orderService = require("../services/orderService");

module.exports = (bot) => {

    bot.on("callback_query", async (query) => {

        const data = query.data;

        if (
            !data.startsWith("approve_") &&
            !data.startsWith("reject_")
        ) {
            return;
        }

        await bot.answerCallbackQuery(query.id);

        if (data.startsWith("reject_")) {

            const orderId =
                data.replace("reject_", "");

            const adminSessionService =
                require("../services/adminSessionService");

            await adminSessionService.saveSession(

                query.from.id,

                orderId,

                "reject_reason"

            );

            await bot.sendMessage(

                query.message.chat.id,

                "❌ Rejection လုပ်ရသည့် အကြောင်းအရင်းအား ရိုက်ထည့်ပေးပါ။"

            );

            return;

        }

        const orderId = data.replace("approve_", "");

        const order = await orderService.getOrderById(orderId);

        if (!order) {

            await bot.sendMessage(
                query.message.chat.id,
                "❌ Order not found."
            );

            return;

        }

        await db.query(
            `
            UPDATE orders
            SET
                status = 'approved',
                approved_at = NOW()
            WHERE id = ?
            `,
            [orderId]
        );

        await bot.sendMessage(
            order.user_id,
            `🎉 ဝယ်ယူမှု အောင်မြင်ပါသည်။
သင့်၏ Package ကို အောင်မြင်စွာ ဆောင်ရွက်ပေးပြီးဖြစ်ပါသည်။ ✅

📡 Operator: ${order.operator}

📦 Package:
${order.package_name}

📱 Phone:
${order.phone}

Plugo ကို ယုံကြည်စွာ အသုံးပြုပေးသည့်အတွက် အထူးကျေးဇူးတင်ရှိပါသည်။ ❤️
ထပ်မံဝယ်ယူလိုပါက /start ကို နှိပ်၍ အချိန်မရွေး Package များကို ထပ်မံဝယ်ယူနိုင်ပါသည်။
`
        );

        await bot.editMessageCaption(

            `✅ APPROVED

━━━━━━━━━━━━━━

👤 Customer
${order.name}

📱 Phone
${order.phone}

📦 Package
${order.package_name}

💰 ${Number(order.package_price).toLocaleString()} Ks

Approved Successfully ✅`,

            {
                chat_id: query.message.chat.id,
                message_id: query.message.message_id
            }

        );

    });

};