require("dotenv").config();

const bot = require("./bot");


require("./handlers/startHandler")(bot);

require("./handlers/buyHandler")(bot);

require("./handlers/operatorHandler")(bot);

require("./handlers/packageHandler")(bot);

require("./handlers/messageRouter")(bot);

require("./handlers/paymentHandler")(bot);

require("./handlers/adminHandler")(bot);

require("./handlers/adminRejectStep")(bot);

require("./handlers/priceListHandler")();

require('./handlers/contentHandler')();

console.log("Telegram Bot Started...");