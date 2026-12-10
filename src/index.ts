import { RefreshingAuthProvider, type AccessToken } from "@twurple/auth";
import { ChatClient } from "@twurple/chat";
import { promises as fs } from "fs";
import { TaskManager } from "./tasks.js";
import repl from "node:repl";
import { extractUserName } from "@twurple/api";

process.loadEnvFile();

const channelName = process.env.TWITCH_USER;
const clientId = process.env.CLIENT_ID;
const clientSecret = process.env.CLIENT_SECRET;

if (!channelName || !clientId || !clientSecret) {
  throw new Error(
    "TWITCH_USER, CLIENT_ID, and CLIENT_SECRET must all be set in the environment",
  );
}

const tokenData: AccessToken = JSON.parse(
  await fs.readFile("./tokens.json", "utf-8"),
);

const authProvider = new RefreshingAuthProvider({ clientId, clientSecret });

authProvider.onRefresh(async (userId, newTokenData) => {
  await fs.writeFile(
    "./tokens.json",
    JSON.stringify(newTokenData, null, 4),
    "utf-8",
  );
});

await authProvider.addUserForToken(tokenData, ["chat"]);

const chatClient = new ChatClient({
  authProvider,
  channels: [channelName],
});

chatClient.connect();

chatClient.onMessage((channel, user, text, msg) => {
  if (text === "!ping") {
    chatClient.say(channel, "Pong!");
  }
  if (text === "!addtask") {
    chatClient.say(channel, "Task Added!");
  }
  // if (text === "!list") {
  //   chatClient.say(channel, `${user.UserTaskList.getTasks()`);
  // }
});

const manager = new TaskManager();
const aliceList = manager.getListForUser("alice_123");
aliceList.addTask("finish project report");

const r = repl.start({ prompt: "yptsk> " });
r.context.manager = manager;
