const sessionService =
    require("../services/sessionService");

const phoneStep =
    require("./steps/phoneStep");

const paymentPhotoStep =
    require("./steps/paymentPhotoStep");

const last5Step =
    require("./steps/last5Step");

module.exports = (bot) => {


    bot.on("message", async (msg) => {


        const session =
            await sessionService.getSession(
                msg.from.id
            );

        if (!session) {
            return;
        }


        switch (session.current_step) {


            case "phone":

                return phoneStep(
                    bot,
                    msg,
                    session
                );


            case "payment_photo":

                return paymentPhotoStep(
                    bot,
                    msg,
                    session
                );

            case "last5":

                return last5Step(
                    bot,
                    msg,
                    session
                );
                
            default:

                return;

        }


    });


};