import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private users: User[] = [
    { id: 1, name: 'Іван', email: 'ivan@gmail.com', age: 25 },
    { id: 2, name: 'Марія', email: 'maria@gmail.com', age: 30 }
  ];

  private usersSubject = new BehaviorSubject<User[]>([...this.users]);
  users$ = this.usersSubject.asObservable();

  getUsers() {
    return [...this.users];
  }

  addUser(user: Omit<User, 'id'>) {
    const newUser: User = {
      id: Date.now(),
      ...user
    };
    this.users.push(newUser);
    this.usersSubject.next([...this.users]);
  }

  deleteUser(id: number) {
    this.users = this.users.filter(u => u.id !== id);
    this.usersSubject.next([...this.users]);
  }

  getUser(id: number) {
    return this.users.find(u => u.id === id);
  }

  updateUser(updatedUser: User) {
    const index = this.users.findIndex(u => u.id === updatedUser.id);
    this.users[index] = updatedUser;
    this.usersSubject.next([...this.users]);
  }
}
