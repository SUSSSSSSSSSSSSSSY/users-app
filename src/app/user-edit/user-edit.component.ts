import { Component, Input, OnChanges } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';
import { UserService, User } from '../user.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-edit.component.html',
  styleUrls: ['./user-edit.component.css']
})
export class UserEditComponent implements OnChanges {

  @Input() userId!: number;
  user!: User;

  constructor(private userService: UserService) {}

  ngOnChanges() {
    this.user = this.userService.getUser(this.userId)!;
  }

  save(form: NgForm) {
    if (!form.valid) return;
    this.userService.updateUser(this.user);
    alert('Збережено!');
  }
}
