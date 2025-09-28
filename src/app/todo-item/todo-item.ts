import { Component, Input } from '@angular/core';
import { TodoItem } from '../todo-item';
import { TodoService } from '../todo';

@Component({
  selector: 'app-todo-item',
  templateUrl: './todo-item.html',
  styleUrls: ['./todo-item.css']
})
export class TodoItemComponent {
  @Input() item!: TodoItem;

  constructor(private todo: TodoService) {}

  onToggleDone(): void {
    this.todo.toggleItemDone(this.item.id);
  }

  onDelete(): void {
    this.todo.deleteItem(this.item.id);
  }
}