import { Injectable } from '@angular/core';
import { TaskInfoModel, taskModel } from '../models/task.model';
import { take } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TasksService {

  private tasks: taskModel[] = [
  ];

  constructor(){
let stored = localStorage.getItem("tasks") ?? JSON.stringify([]);
this.tasks = JSON.parse(stored);
this.updateLocalStorage();

  }
  getUserTasks(userId: string): taskModel[]{
    return this.tasks.filter((task) => task.userId === userId);
  }

  addTask(taskInfo: TaskInfoModel, userId: string):void{
    let newTask: taskModel ={
      id : new Date().getTime().toString(),
      userId: userId,
      ...taskInfo
    }

    this.tasks.push(newTask);
    this.updateLocalStorage();
  }

  completeTask(taskId: string){
    this.tasks = this.tasks.filter((task) => task.id != taskId);
    this.updateLocalStorage();
  }

  private updateLocalStorage():void{
    localStorage.setItem("tasks", JSON.stringify(this.tasks));

  }
}