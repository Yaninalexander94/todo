import { TodoActions, TodoActionsTypes as actions } from '../actions';
import { TodoState } from '../state';

export const TODO_REDUCER = (
  state: TodoState = new TodoState(),
  action: TodoActions,
): Partial<TodoState> => {
  switch (action.type) {
    case actions.LOAD_TODO_LIST:
      return action.payload(state);
    case actions.LOAD_TODO_LIST_SUCCESS:
      return action.payload(state);
    case actions.LOAD_TODO_LIST_FAILURE:
      return action.payload(state);
    default:
      return new TodoState(state);
  }
};
