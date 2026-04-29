import { Component ,Input} from '@angular/core';
import { TasksService } from '../../services/tasks.service';
import { required } from '@angular/forms/signals';
import { taskModel } from '../../models/task.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-task',
  imports: [DatePipe],
    standalone: true,
  templateUrl: './task.component.html',
  styleUrl: './task.component.scss',
})
export class TaskComponent {

  @Input({required: true}) task !: taskModel;
  constructor(private tasksService: TasksService){}

  doneTask():void{
    this.tasksService.completeTask(this.task.id);
  }
}
