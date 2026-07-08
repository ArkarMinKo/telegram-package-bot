const fs = require("fs");
const path = require("path");

const sessionService =
    require("../../services/sessionService");

const db = require("../../db");


module.exports = async (bot, msg, session) => {


    if (!msg.photo) {

        await bot.sendMessage(
            msg.chat.id,
            "❌ ကျေးဇူးပြု၍ ငွေလွှဲ screenshot ကိုသာ ပေးပို့ပေးပါရှင့် 📸"
        );

        return;

    }


    const photo =
        msg.photo[msg.photo.length - 1];


    const fileId =
        photo.file_id;


    const file =
        await bot.getFile(fileId);


    const fileUrl =
        `https://api.telegram.org/file/bot${process.env.BOT_TOKEN}/${file.file_path}`;


    const response =
        await fetch(fileUrl);


    const buffer =
        await response.arrayBuffer();



    const fileName =
        `payment_${Date.now()}.jpg`;


    const savePath =
        path.join(
            __dirname,
            "../../../uploads",
            fileName
        );


    fs.writeFileSync(
        savePath,
        Buffer.from(buffer)
    );


    await db.query(
        `
        UPDATE orders

        SET payment_photo = ?

        WHERE id = ?

        `,
        [
            fileName,
            session.order_id
        ]
    );



    await sessionService.saveSession(

        msg.from.id,

        session.selected_package_id,

        "last5",

        session.order_id

    );

    const [rows] = await db.query(
        `
    SELECT payment_method
    FROM orders
    WHERE id = ?
    `,
        [session.order_id]
    );

    const paymentMethod = rows[0].payment_method;

    const message = `✅ ငွေလွှဲပြေစာ လက်ခံရရှိပါသည်။\n\nနောက်ဆုံးအနေနဲ့ Transaction ID (လုပ်ငန်းစဉ်အမှတ်) ကို ရိုက်ထည့်ပေးပါရှင့်။\n⚠️ (ပုံတွင် ဝိုင်းပြထားသည့် မိမိငွေလွှဲပြေစာရဲ့နောက်ဆုံးဂဏန်း 5 လုံး ကိုသာ ရိုက်ထည့်ပေးပါ)`

    let imageName;

    switch (paymentMethod) {

        case "KBZPay":
            imageName = "kpayeg.jpg";
            break;

        case "WavePay":
            imageName = "wavepayeg.jpg";
            break;

        default:
            imageName = "default.jpg";
    }

    const photoPath = path.join(
        __dirname,
        "../../../default",
        imageName
    );

    await bot.sendPhoto(

        msg.chat.id,
        photoPath,
        {
            caption: message
        }
    );


};