import { RefreshingAuthProvider, type AccessToken } from "@twurple/auth";
import { ChatClient } from "@twurple/chat";
import { promises as fs } from "fs";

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
});

class Task {
  id: number;
  text: string;
  completed: boolean;

  constructor(text: string) {
    this.id = UserTaskList.length;
    this.text = text;
    this.completed = false;
  }
}

class UserTaskList {
  userId: string;
  tasks: Task[];

  constructor(userId: string) {
    this.userId = userId;
    this.tasks = [];
  }

  addTask(task: string): Task {
    const newTask = new Task(task);
    this.tasks.push(newTask);
    return newTask;
  }

  getTasks(): Task[] {
    return this.tasks;
  }
}

class TaskManager {
  private userLists: Map<string, UserTaskList>;

  constructor() {
    this.userLists = new Map();
  }

  getListForUser(userId: string): UserTaskList {
    let list = this.userLists.get(userId);
    if (!list) {
      list = new UserTaskList(userId);
      this.userLists.set(userId, list);
    }
    return list;
  }
}

const manager = new TaskManager();
const aliceList = manager.getListForUser("alice_123");
aliceList.addTask("finish project report");
