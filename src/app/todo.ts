import { Injectable } from '@angular/core';
import { TodoItem } from './todo-item';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private allItems: TodoItem[] = [
    { id: 1, description: 'Изучить Angular', done: false },
    { id: 2, description: 'Написать ToDo app', done: true },
    { id: 3, description: 'Разобраться с компонентами', done: false },
  ];

  getItems(): TodoItem[] {
    return this.allItems;
  }

  addItem(description: string): void {
    if (!description.trim()) return;
    const newItem: TodoItem = {
      id: Date.now(), 
      description: description.trim(),
      done: false
    };
    this.allItems.unshift(newItem); 
  }

  deleteItem(id: number): void {
    this.allItems = this.allItems.filter(item => item.id !== id);
  }

  toggleItemDone(id: number): void {
    const item = this.allItems.find(i => i.id === id);
    if (item) {
      item.done = !item.done;
    }
  }
}