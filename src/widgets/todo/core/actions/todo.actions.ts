import { LoadTodoListFailure } from './load-todo-list-failure.action';
import { LoadTodoListSuccess } from './load-todo-list-success.action';
import { LoadTodoList } from './load-todo-list.action';

export type TodoActions = LoadTodoList | LoadTodoListSuccess | LoadTodoListFailure;
