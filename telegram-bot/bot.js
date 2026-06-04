require("dotenv").config();
const TelegramBot = require("node-telegram-bot-api");
const https = require("https");

const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, { polling: true });

// Your Firebase Realtime Database URL
const DB_URL = "https://smart-task-manager-9ca9a-default-rtdb.firebaseio.com";

console.log("🤖 Smart Task Manager Bot is running...");

// ─── Firebase Helper Functions ────────────────────────────

function firebaseGet(path) {
  return new Promise((resolve, reject) => {
    https.get(`${DB_URL}/${path}.json`, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => resolve(JSON.parse(data)));
    }).on("error", reject);
  });
}

function firebasePost(path, body) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(body);
    const url = new URL(`${DB_URL}/${path}.json`);
    const options = {
      hostname: url.hostname,
      path: url.pathname + url.search,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(data),
      },
    };
    const req = https.request(options, (res) => {
      let responseData = "";
      res.on("data", (chunk) => (responseData += chunk));
      res.on("end", () => resolve(JSON.parse(responseData)));
    });
    req.on("error", reject);
    req.write(data);
    req.end();
  });
}

function firebasePatch(path, body) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(body);
    const url = new URL(`${DB_URL}/${path}.json`);
    const options = {
      hostname: url.hostname,
      path: url.pathname + url.search,
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(data),
      },
    };
    const req = https.request(options, (res) => {
      let responseData = "";
      res.on("data", (chunk) => (responseData += chunk));
      res.on("end", () => resolve(JSON.parse(responseData)));
    });
    req.on("error", reject);
    req.write(data);
    req.end();
  });
}

function firebaseDelete(path) {
  return new Promise((resolve, reject) => {
    const url = new URL(`${DB_URL}/${path}.json`);
    const options = {
      hostname: url.hostname,
      path: url.pathname + url.search,
      method: "DELETE",
    };
    const req = https.request(options, (res) => {
      let responseData = "";
      res.on("data", (chunk) => (responseData += chunk));
      res.on("end", () => resolve(responseData));
    });
    req.on("error", reject);
    req.end();
  });
}

async function getUserTasks(chatId) {
  const data = await firebaseGet(`tasks`);
  if (!data) return [];
  return Object.entries(data)
    .map(([id, val]) => ({ id, ...val }))
    .filter((t) => !t.completed);
}

async function getUserNotes(chatId) {
  const data = await firebaseGet(`bot_notes/${chatId}`);
  if (!data) return [];
  return Object.entries(data).map(([id, val]) => ({ id, ...val }));
}

// ─── Commands ─────────────────────────────────────────────

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    `👋 *Welcome to Smart Task Manager Bot!*\n\nManage your tasks, notes and reminders right here.\n\nType /help to see all commands.`,
    { parse_mode: "Markdown" }
  );
});

bot.onText(/\/help/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    `*📋 Commands:*\n\n` +
    `/add <task> — Add a task\n` +
    `/list — Show pending tasks\n` +
    `/done <number> — Mark task complete\n` +
    `/delete <number> — Delete a task\n` +
    `/note <text> — Save a note\n` +
    `/notes — Show all notes\n` +
    `/remind <minutes> <text> — Set reminder\n` +
    `/help — Show this message`,
    { parse_mode: "Markdown" }
  );
});

bot.onText(/\/add (.+)/, async (msg, match) => {
  const title = match[1].trim();
  const chatId = msg.chat.id;
  try {
    await firebasePost(`tasks`, {
  title,
  completed: false,
  priority: "medium",
  category: "work",
  dueDate: "",
  createdAt: Date.now(),
  source: "telegram",
});
    bot.sendMessage(chatId, `✅ Task added: *${title}*`, { parse_mode: "Markdown" });
  } catch (err) {
    bot.sendMessage(chatId, "❌ Error adding task.");
    console.error(err);
  }
});

bot.onText(/\/list/, async (msg) => {
  const chatId = msg.chat.id;
  const tasks = await getUserTasks(chatId);
  if (!tasks.length) {
    return bot.sendMessage(chatId, "✅ No pending tasks!");
  }
  const text = tasks.map((t, i) => `${i + 1}. ${t.title}`).join("\n");
  bot.sendMessage(chatId, `*📋 Your Tasks:*\n\n${text}`, { parse_mode: "Markdown" });
});

bot.onText(/\/done (\d+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const index = parseInt(match[1]) - 1;
  const tasks = await getUserTasks(chatId);
  if (index < 0 || index >= tasks.length) {
    return bot.sendMessage(chatId, "❌ Invalid number. Use /list to see tasks.");
  }
  const task = tasks[index];
  await firebasePatch(`tasks/${task.id}`, { completed: true });
  bot.sendMessage(chatId, `🎉 Done: *${task.title}*`, { parse_mode: "Markdown" });
});

bot.onText(/\/delete (\d+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const index = parseInt(match[1]) - 1;
  const tasks = await getUserTasks(chatId);
  if (index < 0 || index >= tasks.length) {
    return bot.sendMessage(chatId, "❌ Invalid number. Use /list to see tasks.");
  }
  const task = tasks[index];
  await firebaseDelete(`tasks/${task.id}`);
  bot.sendMessage(chatId, `🗑️ Deleted: *${task.title}*`, { parse_mode: "Markdown" });
});

bot.onText(/\/note (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const text = match[1].trim();
  try {
    await firebasePost(`bot_notes/${chatId}`, {
      text,
      createdAt: Date.now(),
    });
    bot.sendMessage(chatId, `📝 Note saved: *${text}*`, { parse_mode: "Markdown" });
  } catch (err) {
    bot.sendMessage(chatId, "❌ Error saving note.");
  }
});

bot.onText(/\/notes/, async (msg) => {
  const chatId = msg.chat.id;
  const notes = await getUserNotes(chatId);
  if (!notes.length) {
    return bot.sendMessage(chatId, "📭 No notes yet. Use /note <text> to save one.");
  }
  const text = notes.map((n, i) => `${i + 1}. ${n.text}`).join("\n");
  bot.sendMessage(chatId, `*📝 Your Notes:*\n\n${text}`, { parse_mode: "Markdown" });
});

bot.onText(/\/remind (\d+) (.+)/, (msg, match) => {
  const chatId = msg.chat.id;
  const minutes = parseInt(match[1]);
  const message = match[2].trim();
  bot.sendMessage(chatId, `⏰ Reminder set for *${minutes} minute(s)*: "${message}"`, {
    parse_mode: "Markdown",
  });
  setTimeout(() => {
    bot.sendMessage(chatId, `🔔 *Reminder:* ${message}`, { parse_mode: "Markdown" });
  }, minutes * 60 * 1000);
});

bot.on("polling_error", (err) => console.error("Polling error:", err));