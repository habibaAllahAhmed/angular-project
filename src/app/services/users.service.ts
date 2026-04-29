import { Injectable } from '@angular/core';
import { UserModel } from '../models/user.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})

export class UsersService {
  private users: UserModel[]=[
    {id:"u1" , name: "Mohamed Atya" , avatar: "user-1.jpg"},
    {id:"u2" , name: "Sarah Ahmed" , avatar: "user-2.jpg"},
    {id:"u3" , name: "Omar Khalid" , avatar: "user-3.jpg"},
    {id:"u4" , name: "Sama Mohamed" , avatar: "user-4.jpg"},
    {id:"u5" , name: "Aliaa El-sayed" , avatar: "user-5.jpg"},
    {id:"u6" , name: "Ahmed Mohamed" , avatar: "user-6.jpg"},
  ];

  getUsers(): UserModel[]{
    return this.users;
  }

}
