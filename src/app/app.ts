import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoFormComponent } from './todo-form/todo-form';
import { TodoListComponent } from './todo-list/todo-list';
import { TodoItemComponent } from './todo-item/todo-item';

@Component({
  selector: 'app-root',
  standalone: true, 
  imports: [
    FormsModule,
    TodoFormComponent,
    TodoListComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'todo-list-app';
}