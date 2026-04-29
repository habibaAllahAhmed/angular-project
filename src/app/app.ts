import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { UserComponent } from './components/user/user.component';
import { TasksComponent } from './components/tasks/tasks.component';
import { UserModel } from './models/user.model';
import { UsersService } from './services/users.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserComponent, TasksComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  users !: UserModel[];
  selectedUser : UserModel | null = null;
  constructor(private usersService : UsersService){
    this.users = usersService.getUsers();
  }

  selectUser(user: UserModel){
    this.selectedUser = user;
  }
}
