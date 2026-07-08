const bot = require("../bot");

const priceService =
    require("../services/priceListService");

const formatter =
    require("../utils/priceListFormatter");

module.exports = () => {

    bot.on("message", async (msg) => {

        if (msg.text !== "💰 Price List") {

            return;

        }

        const rows =
            await priceService.getAllPriceLists();

        const message =
            formatter(rows);

        await bot.sendMessage(

            msg.chat.id,

            message

        );

    });

};