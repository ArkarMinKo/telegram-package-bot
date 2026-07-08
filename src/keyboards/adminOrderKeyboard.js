module.exports = (orderId) => {

    return {

        reply_markup: {

            inline_keyboard: [

                [
                    {
                        text: "✅ Approve",
                        callback_data: `approve_${orderId}`
                    }
                ],

                [
                    {
                        text: "❌ Reject",
                        callback_data: `reject_${orderId}`
                    }
                ]

            ]

        }

    };

};