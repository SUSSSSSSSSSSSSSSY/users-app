import { Component } from '@angular/core';
import { UserAddComponent } from './user-add/user-add.component';
import { UserEditComponent } from './user-edit/user-edit.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserAddComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {}
