const { Telegraf } = require ("telegraf");
const TOKEN = "8071291859:AAE00iMCAlPWPyKvDKay-ljkXJYNe4vbSdU";
const bot = new Telegraf(TOKEN);

const web_link = "https://684672510655af267902c32f--starlit-concha-1c16d9.netlify.app/";

bot.start((ctx) =>
  ctx.reply("Welcome :)))))", {
    reply_markup: {
      keyboard: [[{ text: "web app", web_app: { url: web_link } }]],
    },
  })
);

bot.launch();
