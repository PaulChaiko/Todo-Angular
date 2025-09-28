import { Component } from '@angular/core';
import { TodoService } from '../todo';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo-form.html',
  styleUrls: ['./todo-form.css']
})
export class TodoFormComponent {
  description = '';

  constructor(private TodoService: TodoService) {}

  addItem(): void {
    this.TodoService.addItem(this.description);
    this.description = ''; 
  }
}