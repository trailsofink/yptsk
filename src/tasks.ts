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

export { Task, UserTaskList, TaskManager };
