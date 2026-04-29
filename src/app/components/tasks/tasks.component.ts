import { Component ,Input } from '@angular/core';
import { TaskComponent } from "../task/task.component";
import { NewTaskComponent } from '../new-task/new-task.component';
import { UserModel } from '../../models/user.model';
import { taskModel } from '../../models/task.model';
import { TasksService } from '../../services/tasks.service';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'app-tasks',
    standalone: true,
  imports: [TaskComponent , NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.scss',
})
export class TasksComponent {
  
  @Input({required:true , alias: "currentSelectedUser"}) selectedUser !: UserModel;

  isPopupActive: boolean = false;

  constructor( private taskService: TasksService){
  }

  get getTasks(): taskModel[]{
    return this.taskService.getUserTasks(this.selectedUser.id)
  };

  toggleTask(): void{
    this.isPopupActive = !this.isPopupActive;
  }

}
