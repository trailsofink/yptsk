const ComfyJS = require("comfy.js");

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

ComfyJS.onCommand = (user, command, message, flags, extra) => {
  if (flags.broadcaster && command === "test") {
    console.log("!test was typed in chat");
  }
  if (command === "task") {
    const followerList = manager.getListForUser(user);
    followerList.addTask(message);
    console.log(`You created a task! "${message}"`);
    console.log(followerList.tasks.at(-1).text);
    console.log(followerList.userId);
  }
};
ComfyJS.Init("the_hun_");
