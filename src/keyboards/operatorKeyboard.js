module.exports = {

    reply_markup: {

        inline_keyboard: [

            [
                {
                    text: "🟥 Mytel",
                    callback_data: "operator_mytel"
                }
            ],

            [
                {
                    text: "🟦 Atom",
                    callback_data: "operator_atom"
                }
            ],

            [
                {
                    text: "🟨 MPT",
                    callback_data: "operator_mpt"
                }
            ]

        ]

    }

};