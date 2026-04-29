import { Component, EventEmitter , Output ,Input} from '@angular/core';
import { NgForm } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../../services/tasks.service';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
    standalone: true,
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.scss',
})
export class NewTaskComponent {

  @Output() closePopupEvent: EventEmitter<undefined> =  new EventEmitter<undefined>();

  @Input({required:true}) userId !:string;

  constructor(private tasksService: TasksService){}

  fireClosePopupEvent(){
    this.closePopupEvent.emit(undefined);
  }

  addTask(ele: NgForm): void{
    if(ele.invalid)return;
    this.tasksService.addTask(ele.value, this.userId );
    ele.reset();
    this.fireClosePopupEvent();
     }
}
