import { createFeatureSelector, MemoizedSelector } from '@ngrx/store';
import { TODO_REDUCER_NODE } from '../constants';
import { TodoState } from '../state';

export const TODO_STATE_FEATURE_SELECTOR: MemoizedSelector<object, TodoState> = createFeatureSelector<TodoState>(TODO_REDUCER_NODE);
