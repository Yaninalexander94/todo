import { Action } from '@ngrx/store';
import { ITodoItem } from '../interfaces';
import { TodoListState, TodoState } from '../state';
import { TodoActionsTypes } from './todo-actions-types';

export class LoadTodoListSuccess implements Action {
  readonly type = TodoActionsTypes.LOAD_TODO_LIST_SUCCESS;

  constructor(
    public value: ITodoItem[],
  ) {
  }

  public payload(state: TodoState): Partial<TodoState> {
    return new TodoState({
      ...state,
      todoListState: new TodoListState({
        ...state.todoListState,
        loading: false,
        value: this.value,
      }),
    });
  }
}
