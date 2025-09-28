import { Component } from '@angular/core';
import { TodoService } from '../todo';
import { TodoItem } from '../todo-item';
import { TodoItemComponent } from '../todo-item/todo-item';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [TodoItemComponent],
  templateUrl: './todo-list.html',
  styleUrls: ['./todo-list.css']
})
export class TodoListComponent {
  constructor(private todoService: TodoService) {}

  get items(): TodoItem[] {
    return this.todoService.getItems();
  }
}