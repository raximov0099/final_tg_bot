import TelegramBot from "node-telegram-bot-api";
import { config } from "dotenv";
import onStart from "./handlers/onStart.js";
import onProfile from "./handlers/onProfile.js";
import onError from "./handlers/onError.js";
import onCourses from "./handlers/onCourses.js";
config();

export const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

const CHANNEL_ID = "@mashhurbek_itpark";

const checkIfUserSubscribed = async (chatId) => {
  try {
    const chatMember = await bot.getChatMember(CHANNEL_ID, chatId);
    console.log(chatMember.status);

    if (chatMember.status == "left" || chatMember.status == "kicked") {
      return false;
    } else {
      return true;
    }
  } catch {
    console.log("error: chatMember checking");
  }
};

bot.on("message", async (msg) => {
  const chatId = msg.chat.id;
  const firstname = msg.chat.first_name;
  const text = msg.text;

 

  const user_subscribed = await checkIfUserSubscribed(chatId);

  console.log(user_subscribed);

  if (user_subscribed == false) {
    return bot.sendMessage(
      chatId,
      `Hurmatli ${firstname}, \nSiz botimizdan foydalanishingiz uchun oldin quyidagi kanalga obuna bo'lishing garak... 👇`,
      {
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: `MASHHURBEK KANALI`,
                url: `https://t.me/${CHANNEL_ID.slice(1)}`,
              },
            ],
            [
              {
                text: `Obunani tekshirish ✅`,
                callback_data: "confirm_subscribtion",
              },
            ],
          ],
        },
      }
    );
  } 

  if (text == "/start") {
    return onStart(msg);
  }

  if (text == "/profile") {
    return onProfile(msg);
  }

  if (text == "📚 Kurslar") {
    return onCourses(msg);
  }

  return onError(msg);
});

bot.on("callback_query", async (query) => {
  const msg = query.message;
  const data = query.data;
  const queryId = query.id;

  const chatId = msg.chat.id;
  const firstname = msg.chat.first_name;

  if (data == "confirm_subscribtion") {
    console.log("TUGMA BOSILDIII");
    const user_subscribed = await checkIfUserSubscribed(chatId);

    if (user_subscribed == false) {
      return bot.answerCallbackQuery(queryId, {
        text: "Siz hali obuna bo'lmadingiz... ❌",
      });
    } else {
      bot.deleteMessage(chatId, msg.message_id);
      return onStart(msg);
    }
  }

  if (data == "course_english") {
    bot.sendMessage(chatId, `Siz bizning ingliz tili kursimizga yozilmoqchi bo'lsangiz ro'yhatdan o'tish tugmasini bosing`, {
      reply_markup: {
        inline_keyboard: [
          [{ text: `Ro'yhatdan o'tish`, callback_data: "register:english" }],
        ],
      },
    });

    bot.deleteMessage(chatId, msg.message_id);
  } else if (data == "course_russian") {
    bot.sendMessage(chatId, `Siz bizning rus tili kursimizga yozilmoqchi bo'lsangiz ro'yhatdan o'tish tugmasini bosing`, {
      reply_markup: {
        inline_keyboard: [
          [{ text: `Ro'yhatdan o'tish`, callback_data: "register:russian" }]
        ]
      }
    }
   
    )
    bot.deleteMessage(chatId, msg.message_id);
  } else if (data == "course_math") {
    bot.sendMessage(chatId, `Siz bizning matematika kursimizga yozilmoqchi bo'lsangiz ro'yhatdan o'tish tugmasini bosing`, {
      reply_markup: {
        inline_keyboard: [
          [{ text: "Ro'yhatdan o'tish", callback_data:"register:russian" }]
        ]
      }
    })
    bot.deleteMessage(chatId, msg.message_id);
  } else if (data == "course_programming") {
    bot.sendMessage(chatId, `Siz bizning dasturlash kursimizga yozilmoqchi bo'lsangiz ro'yhatdan o'tish tugmasini bosing`, {
       reply_markup: {
        inline_keyboard: [
          [{ text: "Ro'yhatdan o'tish", callback_data:"register:russian" }]
        ]
      }
    })
    bot.deleteMessage(chatId, msg.message_id);
  } else if (data == "course_design") {
    bot.sendMessage(chatId, `Siz bizning grafik dizayn kursimizga yozilmoqchi bo'lsangiz ro'yhatdan o'tish tugmasini bosing `, {
          reply_markup: {
        inline_keyboard: [
          [{ text: "Ro'yhatdan o'tish", callback_data:"register:russian" }]
        ]
      }
    })
    bot.deleteMessage(chatId, msg.message_id);
  }
});

console.log("Bot ishga tushdi...");