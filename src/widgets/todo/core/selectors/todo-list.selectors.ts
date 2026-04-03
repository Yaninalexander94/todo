import { createSelector, MemoizedSelector } from '@ngrx/store';
import { TodoState, TodoListState } from '../state';
import { TODO_STATE_FEATURE_SELECTOR } from './todo.selectors';

export const TODO_LIST_SELECTOR: MemoizedSelector<TodoState, TodoListState> = createSelector(
  TODO_STATE_FEATURE_SELECTOR,
  (state: TodoState) => state.todoListState,
);
