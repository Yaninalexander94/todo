import { HttpErrorResponse } from '@angular/common/http';
import { DestroyRef, inject, Injectable, Signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { select, Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { TodoRepository } from '../data';
import * as actions from './actions';
import { ITodoItem } from './interfaces';
import { TODO_STATE_FEATURE_SELECTOR } from './selectors';
import { TodoState } from './state';

@Injectable()
export class TodoFacade {
  private state$: Observable<TodoState> = this.store$.pipe(select(TODO_STATE_FEATURE_SELECTOR));
  public stateSignal$: Signal<TodoState> = toSignal(this.state$, {initialValue: new TodoState()});

  private destroyRef: DestroyRef = inject(DestroyRef);

  constructor(
    private store$: Store<TodoState>,
    private repository: TodoRepository,
  ) {
  }

  /**
   * Загрузка списка TODO
   */
  public loadTodoList(): void {
    this.store$.dispatch(new actions.LoadTodoList());

    this.repository.getTodoList()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (value: ITodoItem[]) => {
          this.store$.dispatch(new actions.LoadTodoListSuccess(value));
        },
        error: (er: HttpErrorResponse) => {
          this.store$.dispatch(new actions.LoadTodoListFailure(er));
        },
      });
  }

  /**
   * Обновление элемента списка TODO
   */
  public updateTodoItem(item: ITodoItem): void {
    this.repository.updateTodoItem(item)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => {
          this.loadTodoList();
        },
        error: (er: HttpErrorResponse) => {
          this.store$.dispatch(new actions.LoadTodoListFailure(er));
        },
      });
  }

  /**
   * Удаление элемента списка TODO
   */
  public deleteTodoItem(id: string): void {
    this.repository.deleteTodoItem(id)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => {
          this.loadTodoList();
        },
        error: (er: HttpErrorResponse) => {
          this.store$.dispatch(new actions.LoadTodoListFailure(er));
        },
      });
  }

  /**
   * Добавление элемента списка TODO
   */
  public addTodoItem(item: Partial<ITodoItem>): void {
    this.repository.addTodoItem(item)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => {
          this.loadTodoList();
        },
        error: (er: HttpErrorResponse) => {
          this.store$.dispatch(new actions.LoadTodoListFailure(er));
        },
      });
  }
}
