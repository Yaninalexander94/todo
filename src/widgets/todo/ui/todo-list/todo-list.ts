import { Component, computed, OnInit, Signal, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableModule } from '@angular/material/table';
import { TranslateModule } from '@ngx-translate/core';
import { ITodoItem, TodoFacade } from '../../core';
import { TodoRepository } from '../../data';

@Component({
  selector: 'app-todo-list',
  imports: [
    MatTableModule,
    MatCheckboxModule,
    FormsModule,
    TranslateModule,
  ],
  providers: [
    TodoRepository,
    TodoFacade,
  ],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
  standalone: true,
})
export class TodoList implements OnInit {
  public displayedColumns: string[] = ['name', 'isComplited', 'delete'];

  public isLoading$: Signal<boolean> = computed((): boolean => this.todoFacade.stateSignal$().todoListState.loading);
  public todoList$: Signal<ITodoItem[]> = computed((): ITodoItem[] => this.todoFacade.stateSignal$().todoListState.value);

  public newTodoName$: WritableSignal<string> = signal<string>('');
  public addButtonDisabled$: Signal<boolean> = computed((): boolean => !this.newTodoName$() || this.newTodoName$().trim().length === 0);

  constructor(
    private todoFacade: TodoFacade,
  ) {
  }

  /**
   * Инициализация компонента
   */
  public ngOnInit(): void {
    this.todoFacade.loadTodoList();
  }

  /**
   * Обновление элемента списка TODO
   */
  public onCompletedChange(item: ITodoItem, isCompleted: boolean): void {
    this.todoFacade.updateTodoItem({...item, isCompleted: isCompleted});
  }

  /**
   * Удаление элемента списка TODO
   */
  public onDelete(id: string): void {
    this.todoFacade.deleteTodoItem(id);
  }

  /**
   * Добавление нового элемента списка TODO
   */
  public onAddTodo(): void {
    if (!this.addButtonDisabled$()) {
      this.todoFacade.addTodoItem({
        name: this.newTodoName$().trim(),
        isCompleted: false,
      });

      this.newTodoName$.set('');
    }
  }
}
