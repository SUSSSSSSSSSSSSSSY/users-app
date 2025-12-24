import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../user.service';
import { CommonModule } from '@angular/common';
import { UserEditComponent } from '../user-edit/user-edit.component';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-user-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, UserEditComponent],
  templateUrl: './user-add.component.html',
  styleUrls: ['./user-add.component.css'],
  animations: [
    trigger('userAnim', [
      state('void', style({ opacity: 0, transform: 'translateY(-10px)' })),
      transition('void => *', animate('200ms ease-out')),
      transition('* => void', animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(10px)' })))
    ])
  ]
})
export class UserAddComponent implements OnInit {

  userForm!: FormGroup;
  users: any[] = [];
  selectedId: number | null = null;

  constructor(private fb: FormBuilder, private userService: UserService) {}

  ngOnInit() {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      age: [null, [Validators.required, Validators.min(19)]]
    });

    this.userService.users$.subscribe(u => this.users = u);
  }

  submit() {
    if (this.userForm.invalid) return;
    this.userService.addUser(this.userForm.value);
    this.userForm.reset();
  }

  selectUser(id: number) {
    this.selectedId = id;
  }

  deleteUser(id: number) {
    this.userService.deleteUser(id);
    if (this.selectedId === id) this.selectedId = null;
  }
}
