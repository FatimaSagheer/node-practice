import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { User } from './services/user';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('user-crud-app');
   users: any[] = [];

  constructor(private userService: User) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe((res: any) => {
      this.users = res.data;
    });
  }

  addUser(form: any) {
    this.userService.createUser(form.value).subscribe(() => {
      this.loadUsers();
      form.reset();
    });
  }

  deleteUser(id: string) {
    this.userService.deleteUser(id).subscribe(() => {
      this.loadUsers();
    });
  }
}
