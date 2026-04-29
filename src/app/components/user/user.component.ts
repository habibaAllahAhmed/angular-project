import { Component ,Input } from '@angular/core';
import { UserModel } from '../../models/user.model';
import { required } from '@angular/forms/signals';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-user',
  imports: [UserComponent , NgClass],
    standalone: true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss',
})
export class UserComponent {

  @Input({ required: true , alias : "currentUser"}) user !: UserModel;

  @Input({required: true}) isUserSelected: boolean = false;
}
