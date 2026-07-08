module.exports = {

    reply_markup: {

        inline_keyboard: [

            [
                {
                    text: "🟢 KBZPay",
                    callback_data: "payment_kbz"
                }
            ],

            [
                {
                    text: "🟡 WavePay",
                    callback_data: "payment_wave"
                }
            ]
        ]

    }

};