const db = require("../../db");

const sessionService =
    require("../../services/sessionService");

const orderService = require("../../services/orderService");
const adminNotifyService = require("../../services/adminNotifyService");

module.exports = async (bot, msg, session) => {


    const last5 = msg.text.trim();


    // Only 5 digits
    if (!/^\d{5}$/.test(last5)) {


        await bot.sendMessage(
            msg.chat.id,
            "❌ payment number မှားယွင်းနေပါသည်။\n\nကျေးဇူးပြု၍ နံပါတ် 5 လုံး အတိအကျ ထည့်ပေးပါ။ ✍️"
        );


        return;

    }



    await db.query(

        `
        UPDATE orders

        SET 
            payment_last5 = ?,
            status = 'waiting_admin'

        WHERE id = ?

        `,

        [
            last5,
            session.order_id
        ]

    );

    const order = await orderService.getOrderById(
        session.order_id
    );

    await adminNotifyService.sendOrderToAdmins(
        bot,
        order
    );

    await sessionService.saveSession(

        msg.from.id,

        session.selected_package_id,

        "completed",

        session.order_id

    );



    await bot.sendMessage(

        msg.chat.id,

        `✅ အချက်အလက်များအားလုံးကို လက်ခံရရှိပြီးဖြစ်ပါသည်။ 🙏

Admin မှ ငွေပေးချေမှုကို စစ်ဆေးအတည်ပြုပြီးသည်နှင့် Package ကို အမြန်ဆုံး ထည့်ပေးပြီး အကြောင်းပြန်ကြားပေးပါမည်။

ကျေးဇူးပြု၍ ခဏလေး စောင့်ဆိုင်းပေးပါရှင့်။ 💙

အကယ်၍ အချိန်အနည်းငယ်ကြာမြင့်နေပါက Admin Account <code>@poepoe2313</code> သို့ တိုက်ရိုက် ဆက်သွယ်မေးမြန်းနိုင်ပါသည်။
`,
        { parse_mode: "HTML" }
    );


};