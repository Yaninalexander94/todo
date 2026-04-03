import { HttpErrorResponse } from '@angular/common/http';
import { Action } from '@ngrx/store';
import { TodoListState, TodoState } from '../state';
import { TodoActionsTypes } from './todo-actions-types';

export class LoadTodoListFailure implements Action {
  readonly type = TodoActionsTypes.LOAD_TODO_LIST_FAILURE;

  constructor(
    public error: HttpErrorResponse,
  ) {
  }

  public payload(state: TodoState): Partial<TodoState> {
    return new TodoState({
      ...state,
      todoListState: new TodoListState({
        ...state.todoListState,
        loading: false,
        error: this.error,
      }),
    });
  }
}
