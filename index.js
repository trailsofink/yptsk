import { RefreshingAuthProvider, StaticAuthProvider } from "@twurple/auth";
import { ApiClient } from "@twurple/api";
import { ChatClient } from "@twurple/chat";
import { Bot, createBotCommand } from "@twurple/easy-bot";
import { promises as fs } from "fs";

process.loadEnvFile();

const clientId = process.env.CLIENT_ID;
const clientSecret = process.env.CLIENT_SECRET;
const tokenData = JSON.parse(await fs.readFile("./tokens.json", "utf-8"));
console.log(`CLIENT ID: ${clientId}`);
console.log(`CLIENT SECRET: ${clientSecret}`);

const authProvider = new RefreshingAuthProvider({ clientId, clientSecret });
authProvider.onRefresh(
  async (userId, newTokenData) =>
    await fs.writeFile(
      `./tokens.json`,
      JSON.stringify(newTokenData, null, 4),
      "utf-8",
    ),
);

await authProvider.addUserForToken(tokenData, ["chat"]);

const chatClient = new ChatClient({ authProvider, channels: ["the_hun_"] });

chatClient.connect();

chatClient.onMessage((channel, user, text, msg) => {
  if (text === "!ping") {
    chatClient.say(channel, "Pong!");
  }
});

class Task {
  constructor(text) {
    this.id = UserTaskList.length;
    this.text = text;
    this.completed = false;
  }
}

class UserTaskList {
  constructor(userId) {
    this.userId = userId;
    this.tasks = [];
  }

  addTask(task) {
    const newTask = new Task(task);
    this.tasks.push(newTask);
    return newTask;
  }

  getTasks() {
    return this.tasks;
  }
}

class TaskManager {
  constructor() {
    this.userLists = new Map();
  }

  getListForUser(userId) {
    if (!this.userLists.has(userId)) {
      this.userLists.set(userId, new UserTaskList(userId));
    }
    return this.userLists.get(userId);
  }
}

const manager = new TaskManager();
const aliceList = manager.getListForUser("alice_123");
aliceList.addTask("finish project report");

// ComfyJS.onCommand = (user, command, message, flags, extra) => {
//   if (flags.broadcaster && command === "test") {
//     console.log("!test was typed in chat");
//   }
//   if (command === "task") {
//     const followerList = manager.getListForUser(user);
//     followerList.addTask(message);
//     console.log(`You created a task! "${message}"`);
//     console.log(followerList.tasks.at(-1).text);
//     console.log(followerList.userId);
//   }
// };
