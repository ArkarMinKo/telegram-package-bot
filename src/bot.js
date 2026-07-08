// const TelegramBot = require("node-telegram-bot-api");
// require("dotenv").config();

// const bot = new TelegramBot(process.env.BOT_TOKEN, {
//     polling: process.env.BOT_MODE === "polling"
// });

// module.exports = bot;

// const TelegramBot = require("node-telegram-bot-api");

// const bot = new TelegramBot(process.env.BOT_TOKEN, {
//     polling: true
// });

// module.exports = bot;

const TelegramBot = require("node-telegram-bot-api");
require("dotenv").config();

const bot = new TelegramBot(process.env.BOT_TOKEN, {
    polling: true,
});

bot.on("polling_error", (error) => {
    console.error(error);
});

console.log("🤖 Telegram Bot Started");

module.exports = bot;