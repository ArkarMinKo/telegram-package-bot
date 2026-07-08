const db = require("../db");

const orderService =
    require("../services/orderService");

const adminSessionService =
    require("../services/adminSessionService");


module.exports = (bot) => {


    bot.on("message", async (msg) => {


        const session =

            await adminSessionService.getSession(

                msg.from.id

            );


        if (!session) {

            return;

        }


        if (session.current_step !== "reject_reason") {

            return;

        }


        const reason =
            msg.text.trim();


        await db.query(

            `
        UPDATE orders

        SET

            status='rejected',

            reject_reason=?

        WHERE id=?

        `,

            [
                reason,
                session.order_id
            ]

        );


        const order =

            await orderService.getOrderById(

                session.order_id

            );


        await bot.sendMessage(

            order.user_id,

            `❌ သင့်၏ Order ကို အတည်ပြုနိုင်ခြင်း မရှိပါ။

Reason: ${reason}

အထက်ပါအချက်များကို ပြင်ဆင်ပြီးပါက /start ကို နှိပ်၍ ပြန်လည်ဝယ်ယူနိုင်ပါသည်။

မေးမြန်းလိုသည်များ သို့မဟုတ် အကူအညီလိုအပ်ပါက Admin Account <code>@poepoe2313</code> သို့ အချိန်မရွေး ဆက်သွယ်မေးမြန်းနိုင်ပါသည်။

Plugo ကို အသုံးပြုပေးသည့်အတွက် ကျေးဇူးတင်ရှိပါသည်။ 🙏
`

        );


        await bot.sendMessage(

            msg.chat.id,

            "✅ Customer ကို အသိပေးပြီးပါပြီ။"

        );


        await adminSessionService.clearSession(

            msg.from.id

        );


    });


};