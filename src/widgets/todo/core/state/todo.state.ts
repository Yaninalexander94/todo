import { TodoListState } from './todo-list-state';

export class TodoState {
  public readonly todoListState: TodoListState = new TodoListState();

  constructor(
    state?: Partial<TodoState>,
  ) {
    if (state !== undefined) {
      Object.assign(this, state);
    }
  }
}
