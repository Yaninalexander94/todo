import { Action } from '@ngrx/store';
import { TodoListState, TodoState } from '../state';
import { TodoActionsTypes } from './todo-actions-types';

export class LoadTodoList implements Action {
  readonly type = TodoActionsTypes.LOAD_TODO_LIST;

  public payload(state: TodoState): Partial<TodoState> {
    return new TodoState({
      ...state,
      todoListState: new TodoListState({
        ...state.todoListState,
        loading: true,
      }),
    });
  }
}
